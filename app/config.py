import os
from dataclasses import dataclass
from typing import Optional

# Email constants
DEFAULT_SMTP_SERVER = "smtp.gmail.com"
DEFAULT_SMTP_PORT = 587
EMAIL_SUBJECT_PREFIX = "Portfolio Contact"

# App constants  
DEFAULT_SECRET_KEY = "your-secret-key-here"
DEFAULT_DEBUG = True
DEFAULT_HOST = "0.0.0.0"
DEFAULT_PORT = 5000

@dataclass
class EmailConfig:
    smtp_server: str = DEFAULT_SMTP_SERVER
    smtp_port: int = DEFAULT_SMTP_PORT
    sender_email: Optional[str] = None
    receiver_email: Optional[str] = None
    app_password: Optional[str] = None
    
    @classmethod
    def from_env(cls):
        return cls(
            sender_email=os.getenv('EMAIL_FROM'),
            receiver_email=os.getenv('EMAIL_TO'),
            app_password=os.getenv('EMAIL_APP_PASSWORD')
        )

@dataclass
class AppConfig:
    debug: bool = DEFAULT_DEBUG
    host: str = DEFAULT_HOST
    port: int = DEFAULT_PORT
    secret_key: str = DEFAULT_SECRET_KEY
    email: EmailConfig = None
    template_folder: str = "templates"
    static_folder: str = "static"
    
    def __post_init__(self):
        if self.email is None:
            self.email = EmailConfig.from_env()
        
        self.debug = os.getenv('FLASK_DEBUG', '1') == '1'
        self.host = os.getenv('FLASK_HOST', self.host)
        self.port = int(os.getenv('FLASK_PORT', str(self.port)))
        
        if os.getenv('SECRET_KEY'):
            self.secret_key = os.getenv('SECRET_KEY')

@dataclass
class PersonalInfo:
    name: str = "Mary Grygleski"
    title: str = "AI & Technology Strategist, Evangelism & Solutions Architect, Codex Ambassador, Java Champion"
    linkedin_url: str = "https://linkedin.com/in/mary-grygleski"
    youtube_url: str = "https://youtube.com/@marygrygleski9271"
    github_url: str = "https://github.com/mgrygles"
    calendly_url: str = "https://calendly.com/mary-grygleski"
    discord_url: str = "https://discord.gg/RMU4Juw"
    bluesky_url: str = "https://bsky.app/profile/mgrygles.bsky.social"
    profile_image: str = "images/mary-profile.jpg"
    favicon: str = "images/mary-favicon.svg"
    cv_file: str = "assets/mary-grygleski-cv.pdf"

app_config = AppConfig()
personal_info = PersonalInfo() 
