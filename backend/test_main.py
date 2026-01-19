from fastapi.testclient import TestClient
import pytest
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from main import app, get_db, Base
from services.encryption import EncryptionService

# Use in-memory SQLite for tests
SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

@pytest.fixture(scope="function")
def db_session():
    # Create tables
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        # Drop tables after test
        Base.metadata.drop_all(bind=engine)

@pytest.fixture(scope="function")
def client(db_session):
    def override_get_db():
        try:
            yield db_session
        finally:
            pass
    
    app.dependency_overrides[get_db] = override_get_db
    with TestClient(app) as c:
        yield c

def test_health_check(client):
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "active"

def test_register_subscriber(client):
    payload = {
        "full_name": "Test User",
        "phone_number": "+919999999999",
        "aadhaar_hash": "123456789012"
    }
    response = client.post("/api/subscribers/register", json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data["id"] is not None
    assert data["retention_period_days"] == 1825

def test_create_compliance_request(client):
    # 1. Register Subscriber
    sub_res = client.post("/api/subscribers/register", json={
        "full_name": "Suspect One",
        "phone_number": "+918888888888",
        "aadhaar_hash": "ABC123HASH"
    })
    sub_id = sub_res.json()["id"]

    # 2. Create Request
    req_payload = {
        "fir_number": "FIR/TEST/001",
        "agent_id": "Ag-1",
        "subscriber_id": sub_id,
        "start_date": "2026-01-01T00:00:00",
        "end_date": "2026-01-02T00:00:00",
        "legal_authority": "IT Act",
        "data_categories": ["KYC"]
    }
    response = client.post("/api/compliance/requests", json=req_payload)
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "pending"
    assert data["fir_number"] == "FIR/TEST/001"

def test_security_headers(client):
    response = client.get("/health")
    headers = response.headers
    assert headers["X-Frame-Options"] == "DENY"
    assert "nosniff" in headers["X-Content-Type-Options"]

@pytest.fixture
def encryption_service():
    return EncryptionService(key=b'gQyL7V_7-8z5T-example-key-123456789012345=')

def test_vault_retention_logic(db_session, encryption_service):
    from services.compliance import ComplianceVault
    from datetime import datetime
    
    vault = ComplianceVault(db_session, encryption_service)
    
    # Test Registration
    data = {
        "full_name": "Vault User",
        "phone_number": "123",
        "aadhaar_hash": "hash"
    }
    sub = vault.register_subscriber(data)
    
    assert sub.kyc_retention_date is not None
    # Approx 5 years from now
    diff = sub.kyc_retention_date - datetime.utcnow()
    assert diff.days > 365 * 4 

def test_audit_logging_on_register(db_session, encryption_service):
    from services.compliance import ComplianceVault
    from models import AuditTrail
    
    # Registering should create an audit log
    vault = ComplianceVault(db_session, encryption_service)
    sub = vault.register_subscriber({
        "full_name": "Audit User", 
        "phone_number": "000", 
        "aadhaar_hash": "x"
    })
    
    # Check DB for audit
    audit = db_session.query(AuditTrail).filter_by(target_id=sub.id).first()
    assert audit is not None
    assert audit.action == "subscriber_register"
