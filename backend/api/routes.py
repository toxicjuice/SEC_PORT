from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field, EmailStr

from backend.services.contact import send_contact_email

router = APIRouter()


class ContactMessage(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    subject: str = Field(min_length=2, max_length=150)
    message: str = Field(min_length=10, max_length=5000)


@router.post("/contact")
async def submit_contact_form(data: ContactMessage):
    try:
        send_contact_email(
            name=data.name,
            sender_email=data.email,
            subject=data.subject,
            message=data.message
        )

        return {
            "success": True,
            "message": "Your message has been sent successfully."
        }

    except Exception as error:
        print("CONTACT EMAIL ERROR:", repr(error))

        raise HTTPException(
            status_code=500,
            detail="Unable to send your message. Please try again later."
        )