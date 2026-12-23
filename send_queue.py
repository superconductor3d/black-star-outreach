# Server-side sender for GitHub Actions backend.
# Requires repo secrets SMTP_USER / SMTP_PASS (Gmail app password).
# Queue file queue.json: [{"to":"...","subject":"...","body":"..."}]
import json, os, smtplib, ssl
from email.message import EmailMessage
queue=json.load(open("queue.json")) if os.path.exists("queue.json") else []
ctx=ssl.create_default_context()
with smtplib.SMTP_SSL("smtp.gmail.com",465,context=ctx) as s:
    s.login(os.environ["SMTP_USER"],os.environ["SMTP_PASS"])
    for item in queue:
        m=EmailMessage(); m["From"]=os.environ["SMTP_USER"]; m["To"]=item["to"]; m["Subject"]=item["subject"]; m.set_content(item["body"])
        s.send_message(m); print("sent",item["to"])
