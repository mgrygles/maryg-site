import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from typing import Dict, Tuple
import logging
from flask import render_template_string

from config import EmailConfig, EMAIL_SUBJECT_PREFIX

logger = logging.getLogger(__name__)

REQUIRED_FIELDS = ['name', 'email', 'message']
SUCCESS_MESSAGE = "Your message has been sent successfully!"
ERROR_MESSAGE = "Failed to send email. Please try again later."
CONFIG_ERROR = "Email service is not properly configured"

class EmailService:
    def __init__(self, email_config: EmailConfig):
        self.config = email_config
    
    def send_contact_email(self, form_data: Dict[str, str]) -> Tuple[bool, str]:
        try:
            if not self._is_configured():
                return False, CONFIG_ERROR
            
            validation_error = self._validate_form_data(form_data)
            if validation_error:
                return False, validation_error
            
            msg = self._create_email_message(form_data)
            self._send_email(msg)
            
            logger.info(f"Contact email sent from {form_data.get('email')}")
            return True, SUCCESS_MESSAGE
            
        except Exception as e:
            logger.error(f"Failed to send contact email: {e}")
            return False, ERROR_MESSAGE
    
    def _is_configured(self) -> bool:
        return all([
            self.config.sender_email,
            self.config.receiver_email,
            self.config.app_password
        ])
    
    def _validate_form_data(self, form_data: Dict[str, str]) -> str:
        for field in REQUIRED_FIELDS:
            if not form_data.get(field, '').strip():
                return f"Please fill in the {field} field"
        
        email = form_data.get('email', '').strip()
        if '@' not in email or '.' not in email:
            return "Please enter a valid email address"
        
        return ""
    
    def _create_email_message(self, form_data: Dict[str, str]) -> MIMEMultipart:
        data = self._extract_form_data(form_data)
        
        msg = MIMEMultipart('alternative')
        msg['From'] = self.config.sender_email
        msg['To'] = self.config.receiver_email
        msg['Subject'] = self._create_subject(data['subject'], data['name'])
        
        text_content = self._create_text_content(data)
        html_content = self._create_html_content(data)
        
        msg.attach(MIMEText(text_content, 'plain'))
        msg.attach(MIMEText(html_content, 'html'))
        
        return msg
    
    def _extract_form_data(self, form_data: Dict[str, str]) -> Dict[str, str]:
        return {
            'name': form_data.get('name', '').strip(),
            'email': form_data.get('email', '').strip(),
            'subject': form_data.get('subject', '').strip(),
            'message': form_data.get('message', '').strip(),
            'timestamp': datetime.now().strftime("%B %d, %Y at %I:%M %p")
        }
    
    def _create_subject(self, subject: str, name: str) -> str:
        if subject:
            return f"{EMAIL_SUBJECT_PREFIX}: {subject}"
        return f"{EMAIL_SUBJECT_PREFIX}: New Message from {name}"
    
    def _create_html_content(self, data: Dict[str, str]) -> str:
        template = """
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd;">
            <h2>New Contact Form Submission</h2>
            <p>Received on {{ timestamp }}</p>
            
            <h3>Contact Details:</h3>
            <ul>
                <li><strong>Name:</strong> {{ name }}</li>
                <li><strong>Email:</strong> {{ email }}</li>
                <li><strong>Subject:</strong> {{ subject or 'Not specified' }}</li>
            </ul>

            <div style="padding: 15px; margin: 20px 0; border-left: 4px solid #007bff;">
                <h3>Message:</h3>
                <p>{{ message }}</p>
            </div>
        </div>
        """
        return render_template_string(template, **data)
    
    def _create_text_content(self, data: Dict[str, str]) -> str:
        return f"""
New Contact Form Submission
Received on {data['timestamp']}

Contact Details:
Name: {data['name']}
Email: {data['email']}
Subject: {data['subject'] or 'Not specified'}

Message:
{data['message']}
        """.strip()
    
    def _send_email(self, msg: MIMEMultipart) -> None:
        with smtplib.SMTP(self.config.smtp_server, self.config.smtp_port) as server:
            server.starttls()
            server.login(self.config.sender_email, self.config.app_password)
            server.send_message(msg) 