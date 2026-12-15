
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import sqlite3
import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

# Load Gmail credentials
load_dotenv()

SENDER_EMAIL = os.getenv("SENDER_EMAIL")
SENDER_PASSWORD = os.getenv("SENDER_PASSWORD")

# Create FastAPI application
app = FastAPI()

# Allow frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create SQLite database
def create_database():
    conn = sqlite3.connect("contacts.db")
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS contacts (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL,
            message TEXT NOT NULL
        )
    """)

    conn.commit()
    conn.close()

create_database()

# Contact form data model
class ContactMessage(BaseModel):
    name: str
    email: str
    message: str

# Send email notification
def send_email(name, email, message):

    msg = EmailMessage()

    msg["Subject"] = "New Portfolio Contact Message"
    msg["From"] = SENDER_EMAIL
    msg["To"] = SENDER_EMAIL

    msg.set_content(f"""
You received a new message from your portfolio.

Name: {name}
Email: {email}

Message:
{message}
""")

    with smtplib.SMTP_SSL("smtp.gmail.com", 465) as server:
        server.login(SENDER_EMAIL, SENDER_PASSWORD)
        server.send_message(msg)

# Contact form API
@app.post("/contact")
def submit_contact(data: ContactMessage):

    # Save message in SQLite
    conn = sqlite3.connect("contacts.db")
    cursor = conn.cursor()

    cursor.execute(
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)",
        (data.name, data.email, data.message)
    )

    conn.commit()
    conn.close()

    # Send email notification
    send_email(data.name, data.email, data.message)

    return {
        "success": True,
        "message": "Your message was saved and email notification was sent!"
    }
