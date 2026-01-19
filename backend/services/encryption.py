from cryptography.fernet import Fernet
from cryptography.hazmat.primitives import hashes
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2
import base64
import os

class EncryptionService:
    """AES-256 encryption for sensitive data"""
    
    def __init__(self, master_key: str = None):
        self.master_key = master_key or os.getenv("ENCRYPTION_KEY")
        if not self.master_key:
            # Fallback for hackathon dev/demo if env var not set
            # In production this should raise an error
            print("WARNING: ENCRYPTION_KEY not set, using insecure default for dev.")
            self.master_key = "insecure_dev_key_swordnet_2026"
            
        kdf = PBKDF2(
            algorithm=hashes.SHA256(),
            length=32,
            salt=b'swordnet_vault_2026',
            iterations=100000,
        )
        key = base64.urlsafe_b64encode(kdf.derive(self.master_key.encode()))
        self.cipher = Fernet(key)
    
    def encrypt(self, plaintext: str) -> bytes:
        """Encrypt string to bytes"""
        if not plaintext:
            return None
        return self.cipher.encrypt(plaintext.encode())
    
    def decrypt(self, ciphertext: bytes) -> str:
        """Decrypt bytes to string"""
        if not ciphertext:
            return None
        return self.cipher.decrypt(ciphertext).decode()
