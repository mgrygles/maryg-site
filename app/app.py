from flask import Flask, render_template, request, jsonify
import logging
from dotenv import load_dotenv

from config import app_config, personal_info
from services import EmailService

load_dotenv()

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

app = Flask(
    __name__,
    template_folder=app_config.template_folder,
    static_folder=app_config.static_folder
)
app.secret_key = app_config.secret_key

email_service = EmailService(app_config.email)

@app.route('/')
def index():
    return render_template('index.html', personal_info=personal_info)

@app.route('/contact', methods=['POST'])
def contact():
    try:
        form_data = {
            'name': request.form.get('name', ''),
            'email': request.form.get('email', ''),
            'subject': request.form.get('subject', ''),
            'message': request.form.get('message', '')
        }
        
        success, message = email_service.send_contact_email(form_data)
        return jsonify({'success': success, 'message': message})
        
    except Exception as e:
        logging.error(f"Error processing contact form: {e}")
        return jsonify({
            'success': False, 
            'message': 'An error occurred while processing your request.'
        })

if __name__ == '__main__':
    app.run(
        debug=app_config.debug,
        host=app_config.host,
        port=app_config.port
    )
