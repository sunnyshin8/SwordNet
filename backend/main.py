from fastapi import FastAPI, Depends, HTTPException, status, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime
import os
import secrets

from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from slowapi.middleware import SlowAPIMiddleware
from prometheus_fastapi_instrumentator import Instrumentator

from models import Base, KYCSubscriber, SessionLog, ComplianceRequest, AuditTrail
from services.compliance import ComplianceVault, ForensicEngine
from services.encryption import EncryptionService

# Database Setup (SQLite for local dev)
SQLALCHEMY_DATABASE_URL = "sqlite:///./swordnet.db"
engine = create_engine(SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Init DB
import sys
if "pytest" not in sys.modules:
    Base.metadata.create_all(bind=engine)

# Rate Limiter
limiter = Limiter(key_func=get_remote_address)
app = FastAPI(title="SwordNet API", version="1.0.0")
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)
app.add_middleware(SlowAPIMiddleware)

# Prometheus Metrics
Instrumentator().instrument(app).expose(app)

# Security Headers Middleware
@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Strict-Transport-Security"] = "max-age=31536000; includeSubDomains"
    response.headers["Content-Security-Policy"] = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;"
    return response

# CORS
origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Admin Endpoints (Security)
@app.post("/api/system/rotate-keys")
def rotate_api_keys(db: Session = Depends(get_db)):
    """
    Simulates key rotation. In production, this would update the 
    Encrypted Key Vault or Vault service (AWS KMS / HashiCorp Vault).
    """
    new_key_version = secrets.token_hex(4)
    # Log the rotation event to audit trail
    audit = AuditTrail(
        action="key_rotation",
        actor="system",
        actor_role="admin",
        target_type="system",
        target_id="master_key",
        description=f"Rotated system encryption keys to version v{new_key_version}"
    )
    db.add(audit)
    db.commit()
    return {"status": "success", "message": "Keys rotated successfully", "new_version": f"v{new_key_version}"}

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Services
encryption_service = EncryptionService()

# Pydantic Schemas
class SubscriberCreate(BaseModel):
    username: str
    email: str
    phone: str
    full_name: str
    address: str
    id_number: str
    id_type: str
    purpose: str
    registered_ip: str

class SubscriberResponse(BaseModel):
    id: str
    username: str
    email: str
    is_active: bool
    expires_at: Optional[datetime]
    
    class Config:
        orm_mode = True

class ComplianceRequestCreate(BaseModel):
    fir_number: str
    agent_id: str
    request_type: str = "investigation"
    subscriber_id: str
    start_date: datetime
    end_date: datetime
    legal_authority: str
    data_categories: List[str]

# Endpoints

@app.get("/health")
def health_check():
    return {"status": "active", "timestamp": datetime.utcnow().isoformat()}

@app.post("/api/subscribers/register", response_model=SubscriberResponse)
@limiter.limit("5/minute")
def register_subscriber(subscriber: SubscriberCreate, request: Request, db: Session = Depends(get_db)):
    vault = ComplianceVault(db, encryption_service)
    try:
        new_sub = vault.register_subscriber(subscriber.dict())
        return new_sub
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.get("/api/subscribers/{subscriber_id}", response_model=SubscriberResponse)
def get_subscriber(subscriber_id: str, db: Session = Depends(get_db)):
    sub = db.query(KYCSubscriber).filter(KYCSubscriber.id == subscriber_id).first()
    if not sub:
        raise HTTPException(status_code=404, detail="Subscriber not found")
    return sub

@app.post("/api/compliance/requests")
def create_compliance_request(req: ComplianceRequestCreate, db: Session = Depends(get_db)):
    db_req = ComplianceRequest(
        fir_number=req.fir_number,
        requester_id=req.agent_id,
        requester_name="CERT-In Agent", # Mock
        request_type=req.request_type,
        subscriber_id=req.subscriber_id,
        date_range_start=req.start_date,
        date_range_end=req.end_date,
        legal_authority=req.legal_authority,
        data_categories=str(req.data_categories)
    )
    db.add(db_req)
    db.commit()
    db.refresh(db_req)
    return {"id": db_req.id, "status": db_req.status}

@app.get("/api/compliance/requests")
def get_compliance_requests(status: Optional[str] = None, db: Session = Depends(get_db)):
    query = db.query(ComplianceRequest)
    if status:
        query = query.filter(ComplianceRequest.status == status)
    return query.order_by(ComplianceRequest.created_at.desc()).all()



@app.get("/api/audit-trail")
def get_audit_trail(db: Session = Depends(get_db)):
    audits = db.query(AuditTrail).order_by(AuditTrail.created_at.desc()).limit(50).all()
    return audits

@app.post("/api/compliance/requests/{request_id}/approve")
def approve_request(request_id: str, db: Session = Depends(get_db)):
    req = db.query(ComplianceRequest).filter(ComplianceRequest.id == request_id).first()
    if not req:
        raise HTTPException(status_code=404, detail="Request not found")
    
    req.status = "approved"
    req.approval_timestamp = datetime.utcnow()
    
    # Generate Report
    forensic = ForensicEngine(db, encryption_service)
    report = forensic.generate_report(req.subscriber_id, req.date_range_start, req.date_range_end)

    # Blockchain Audit
    try:
        from services.blockchain import BlockchainService
        blockchain = BlockchainService()
        tx_hash = blockchain.record_audit(req.fir_number, report)
        
        req.blockchain_hash = tx_hash
        req.data_provided_timestamp = datetime.utcnow()
        req.status = "completed"  # Mark as fully completed now
    except Exception as e:
        print(f"Blockchain Error: {e}")
        # Continue but log error, maybe keep status as approved but not completed
    
    audit = AuditTrail(
        action="request_approved",
        actor="system",
        actor_role="admin",
        target_type="compliance_request",
        target_id=req.id,
        description=f"Approved request {req.fir_number}",
        blockchain_hash=req.blockchain_hash
    )
    db.add(audit)
    db.commit()
    
    return {"status": req.status, "blockchain_hash": req.blockchain_hash, "report_preview": report}
