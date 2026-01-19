from sqlalchemy import Column, String, Integer, DateTime, Boolean, Text, LargeBinary, Index, ForeignKey
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime, timedelta
import uuid

Base = declarative_base()

class KYCSubscriber(Base):
    __tablename__ = "kyc_subscribers"
    __table_args__ = (
        Index('idx_username', 'username'),
        Index('idx_active_status', 'is_active'),
        Index('idx_expires', 'expires_at'),
    )
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    username = Column(String(255), unique=True, nullable=False)
    email = Column(String(255), nullable=False)
    phone = Column(String(20), nullable=False)
    
    # Encrypted identity fields
    full_name = Column(LargeBinary, nullable=False)  # Encrypted
    address = Column(LargeBinary, nullable=False)  # Encrypted
    id_number = Column(LargeBinary, nullable=False)  # Encrypted (Aadhaar/PAN)
    id_type = Column(String(50), nullable=False)  # "aadhaar", "pan"
    
    # Subscription details
    purpose = Column(String(50), nullable=False)  # "personal", "business"
    subscription_start = Column(DateTime, default=datetime.utcnow)
    subscription_end = Column(DateTime, nullable=True)
    registered_ip = Column(LargeBinary, nullable=True)  # Encrypted
    
    # Compliance tracking
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    expires_at = Column(DateTime, nullable=True, index=True)  # 5 years
    is_active = Column(Boolean, default=True)


class SessionLog(Base):
    __tablename__ = "session_logs"
    __table_args__ = (
        Index('idx_subscriber_session', 'subscriber_id', 'session_start'),
        Index('idx_expires_session', 'expires_at'),
    )
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    subscriber_id = Column(String(36), ForeignKey('kyc_subscribers.id'), nullable=False, index=True)
    session_start = Column(DateTime, default=datetime.utcnow, index=True)
    session_end = Column(DateTime, nullable=True)
    
    # Network metadata
    assigned_ip = Column(String(45), nullable=False)
    vpn_server = Column(String(255), nullable=False)
    client_ip = Column(LargeBinary, nullable=True)  # Encrypted
    
    # Traffic metrics
    bytes_sent = Column(Integer, default=0)
    bytes_received = Column(Integer, default=0)
    protocol = Column(String(50), default="WireGuard")
    status = Column(String(50), default="active")
    
    expires_at = Column(DateTime, nullable=True, index=True)  # 180 days


class ActivityLog(Base):
    __tablename__ = "activity_logs"
    __table_args__ = (
        Index('idx_subscriber_activity', 'subscriber_id', 'timestamp'),
        Index('idx_expires_activity', 'expires_at'),
    )
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    subscriber_id = Column(String(36), ForeignKey('kyc_subscribers.id'), nullable=False, index=True)
    session_id = Column(String(36), ForeignKey('session_logs.id'), nullable=False)
    timestamp = Column(DateTime, index=True)
    
    # Query details
    domain = Column(String(255), nullable=True)
    destination_ip = Column(LargeBinary, nullable=True)  # Encrypted
    sni = Column(String(255), nullable=True)
    port = Column(Integer, nullable=True)
    query_type = Column(String(50), nullable=False)  # "dns", "http", "https"
    
    bytes_sent = Column(Integer, default=0)
    bytes_received = Column(Integer, default=0)
    expires_at = Column(DateTime, index=True)  # 180 days


class ComplianceRequest(Base):
    __tablename__ = "compliance_requests"
    __table_args__ = (
        Index('idx_status_created', 'status', 'created_at'),
    )
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    
    # Request metadata
    request_type = Column(String(50), nullable=False)  # "investigation", "audit"
    fir_number = Column(String(100), nullable=True, unique=True)
    requester_id = Column(String(100), nullable=False)  # CERT-In agent ID
    requester_name = Column(String(255), nullable=False)
    
    # Target data
    subscriber_id = Column(String(36), index=True)
    date_range_start = Column(DateTime, nullable=False)
    date_range_end = Column(DateTime, nullable=False)
    
    # Request scope
    data_categories = Column(Text)  # JSON: ["kyc", "sessions", "activity"]
    incident_description = Column(Text, nullable=True)
    legal_authority = Column(String(255), nullable=False)
    
    # Compliance status
    status = Column(String(50), default="pending")  # pending, approved, denied, completed
    approval_timestamp = Column(DateTime, nullable=True)
    data_provided_timestamp = Column(DateTime, nullable=True)
    
    # Blockchain reference
    blockchain_hash = Column(String(66), nullable=True)  # Keccak256 hash
    ipfs_hash = Column(String(46), nullable=True)  # IPFS content hash
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)


class AuditTrail(Base):
    __tablename__ = "audit_trails"
    __table_args__ = (
        Index('idx_created', 'created_at'),
        Index('idx_target', 'target_type', 'target_id'),
    )
    
    id = Column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    
    action = Column(String(100), nullable=False)
    actor = Column(String(255), nullable=False)
    actor_role = Column(String(50), nullable=False)  # "admin", "govt", "user", "system"
    
    target_type = Column(String(100), nullable=False)
    target_id = Column(String(36), index=True)
    
    description = Column(Text, nullable=False)
    metadata = Column(Text, nullable=True)  # JSON
    
    blockchain_hash = Column(String(66), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow, index=True)
