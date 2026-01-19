from sqlalchemy.orm import Session
from sqlalchemy import and_
from datetime import datetime, timedelta
from models importKYCSubscriber, SessionLog, ActivityLog, ComplianceRequest, AuditTrail
from services.encryption import EncryptionService
import json

class ComplianceVault:
    """Manage KYC data with 5-year retention"""
    
    def __init__(self, db: Session, encryption: EncryptionService):
        self.db = db
        self.encryption = encryption
    
    def register_subscriber(self, data: dict) -> KYCSubscriber:
        """Register new subscriber with encrypted KYC data"""
        
        subscriber = KYCSubscriber(
            username=data['username'],
            email=data['email'],
            phone=data['phone'],
            full_name=self.encryption.encrypt(data['full_name']),
            address=self.encryption.encrypt(data['address']),
            id_number=self.encryption.encrypt(data['id_number']),
            id_type=data['id_type'],
            purpose=data['purpose'],
            registered_ip=self.encryption.encrypt(data['registered_ip']),
            subscription_start=datetime.utcnow()
        )
        
        self.db.add(subscriber)
        
        # Audit log
        audit = AuditTrail(
            action="subscriber_registered",
            actor="system",
            actor_role="system",
            target_type="subscriber",
            target_id=subscriber.id,
            description=f"New subscriber: {data['username']}"
        )
        self.db.add(audit)
        self.db.commit()
        
        return subscriber
    
    def close_subscription(self, subscriber_id: str) -> bool:
        """Close subscription, retain data for 5 years"""
        subscriber = self.db.query(KYCSubscriber).filter(
            KYCSubscriber.id == subscriber_id
        ).first()
        
        if subscriber:
            subscriber.is_active = False
            subscriber.subscription_end = datetime.utcnow()
            subscriber.expires_at = datetime.utcnow() + timedelta(days=365*5)
            self.db.commit()
            return True
        
        return False
    
    def purge_expired(self) -> int:
        """Auto-purge data older than 5 years"""
        cutoff = datetime.utcnow() - timedelta(days=365*5)
        expired = self.db.query(KYCSubscriber).filter(
            KYCSubscriber.expires_at < cutoff
        ).delete()
        self.db.commit()
        return expired


class ForensicEngine:
    """Generate forensic reports for investigations"""
    
    def __init__(self, db: Session, encryption: EncryptionService):
        self.db = db
        self.encryption = encryption
    
    def generate_report(
        self,
        subscriber_id: str,
        start_date: datetime,
        end_date: datetime
    ) -> dict:
        """Generate forensic report for date range"""
        
        # Get all sessions
        sessions = self.db.query(SessionLog).filter(
            and_(
                SessionLog.subscriber_id == subscriber_id,
                SessionLog.session_start >= start_date,
                SessionLog.session_start <= end_date
            )
        ).all()
        
        # Get all activity logs
        session_ids = [s.id for s in sessions]
        activities = self.db.query(ActivityLog).filter(
            ActivityLog.session_id.in_(session_ids)
        ).all() if session_ids else []
        
        # Compile report
        report = {
            "subscriber_id": subscriber_id,
            "date_range": {
                "start": start_date.isoformat(),
                "end": end_date.isoformat()
            },
            "session_count": len(sessions),
            "total_data_transferred": {
                "sent_gb": sum(s.bytes_sent for s in sessions) / (1024**3),
                "received_gb": sum(s.bytes_received for s in sessions) / (1024**3)
            },
            "domains_accessed": list(set(
                a.domain for a in activities if a.domain
            )),
            "connection_summary": {
                "vpn_servers_used": list(set(s.vpn_server for s in sessions)),
                "protocols": list(set(s.protocol for s in sessions)),
                "total_sessions": len(sessions)
            },
            "generated_at": datetime.utcnow().isoformat()
        }
        
        return report
