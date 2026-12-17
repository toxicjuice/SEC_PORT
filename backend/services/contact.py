import smtplib
from email.message import EmailMessage

from backend.core.config import (
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USERNAME,
    SMTP_PASSWORD,
    CONTACT_RECEIVER_EMAIL
)


def send_contact_email(
    name: str,
    sender_email: str,
    subject: str,
    message: str
):

    if not SMTP_USERNAME or not SMTP_PASSWORD:
        raise ValueError("Email credentials are not configured.")

    email = EmailMessage()

    email["Subject"] = f"Portfolio Contact: {subject}"
    email["From"] = SMTP_USERNAME
    email["To"] = CONTACT_RECEIVER_EMAIL
    email["Reply-To"] = sender_email

    email.set_content(
        f"""
New message from your portfolio.

Name: {name}
Email: {sender_email}
Subject: {subject}

Message:
{message}
"""
    )

    with smtplib.SMTP(SMTP_HOST, SMTP_PORT) as server:
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.send_message(email)

    return True