# EmailJS Setup Guide

## Step 1: Create EmailJS Account

1. Go to https://www.emailjs.com/
2. Sign up for a free account
3. Verify your email address

## Step 2: Add Email Service

1. Go to **Email Services** in dashboard
2. Click **Add New Service**
3. Choose **Gmail**
4. **IMPORTANT for Gmail:**
   - Click "Connect Account"
   - Sign in with your Gmail account
   - **Grant ALL permissions** when prompted (especially "Send email on your behalf")
   - Make sure to check "Allow EmailJS to send emails"
   - Complete the OAuth authorization
5. After successful connection, copy your **Service ID**

## Step 3: Create Email Template

1. Go to **Email Templates** in dashboard
2. Click **Create New Template**
3. **Subject Line:**
```
New Contact Form Message from {{from_name}}
```

4. **Email Body (HTML or Plain Text):**
```
You have received a new message from your website contact form.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

CONTACT DETAILS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: {{from_name}}
Email: {{from_email}}
Company: {{company}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MESSAGE:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Reply to: {{reply_to}}
```

5. **IMPORTANT:** Make sure all variables match:
   - `{{from_name}}` - Full Name
   - `{{from_email}}` - Email Address
   - `{{company}}` - Company
   - `{{message}}` - Message
   - `{{reply_to}}` - Reply Email

6. Save and copy your **Template ID**

## Step 4: Get Public Key

1. Go to **Account** → **General**
2. Copy your **Public Key**

## Step 5: Configure in Project

1. Create a `.env` file in the root directory:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

2. Replace the placeholder values with your actual credentials
3. Restart your development server

## Step 6: Test

1. Fill out the contact form on your website
2. Submit and check your email inbox
3. You should receive the form submission

## Troubleshooting

### Gmail API: Request had insufficient authentication scopes

**Solution:**
1. Go to EmailJS Dashboard → **Email Services**
2. Find your Gmail service
3. Click **"Reconnect"** or **"Edit"**
4. **Disconnect** the current connection
5. Click **"Connect Account"** again
6. **IMPORTANT:** When Google asks for permissions, make sure to:
   - Check **ALL permission boxes**
   - Especially allow "Send email on your behalf"
   - Click **"Allow"** for all permissions
   - Complete the full OAuth flow
7. After reconnecting, test again

**Alternative:** Use a different email service like:
- **Outlook/Office 365** (easier setup)
- **SendGrid** (more reliable)
- **Mailgun** (developer-friendly)

## Notes

- Free tier allows 200 emails/month
- `.env` file is already in `.gitignore` (won't be committed)
- Never commit your EmailJS credentials to GitHub
- Gmail requires full OAuth permissions to send emails

