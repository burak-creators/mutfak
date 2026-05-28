import nodemailer from 'nodemailer'

interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions): Promise<boolean> {
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    console.log('📧 Email not configured. Would have sent:', { to, subject })
    return false
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.SMTP_FROM || `Mutfak Ajans <${process.env.SMTP_USER}>`,
      to,
      subject,
      html,
    })

    return true
  } catch (error) {
    console.error('Email send error:', error)
    return false
  }
}

export function contactFormEmailTemplate({
  name,
  email,
  subject,
  message,
}: {
  name: string
  email: string
  subject: string
  message: string
}) {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <style>
        body { font-family: sans-serif; background: #f5f5f5; margin: 0; padding: 20px; }
        .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; }
        .header { background: #0A0A0A; padding: 32px; }
        .header h1 { color: #FF4500; margin: 0; font-size: 24px; }
        .header p { color: #888; margin: 8px 0 0; }
        .body { padding: 32px; }
        .field { margin-bottom: 20px; }
        .label { font-size: 12px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em; color: #888; margin-bottom: 4px; }
        .value { font-size: 16px; color: #111; padding: 12px; background: #f9f9f9; border-radius: 8px; border-left: 3px solid #FF4500; }
        .footer { padding: 20px 32px; background: #f9f9f9; font-size: 12px; color: #888; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🍳 Mutfak</h1>
          <p>Yeni bir mesajınız var!</p>
        </div>
        <div class="body">
          <div class="field">
            <div class="label">Gönderen</div>
            <div class="value">${name}</div>
          </div>
          <div class="field">
            <div class="label">E-posta</div>
            <div class="value">${email}</div>
          </div>
          <div class="field">
            <div class="label">Konu</div>
            <div class="value">${subject}</div>
          </div>
          <div class="field">
            <div class="label">Mesaj</div>
            <div class="value" style="white-space: pre-wrap;">${message}</div>
          </div>
        </div>
        <div class="footer">
          Bu mesaj mutfakajans.com iletişim formu aracılığıyla gönderildi.
        </div>
      </div>
    </body>
    </html>
  `
}
