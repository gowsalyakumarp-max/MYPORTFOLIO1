import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'portfolio-mail-api' });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !subject || !message) {
    return res.status(400).json({
      ok: false,
      error: 'Please fill in all fields (name, email, subject, and message).',
    });
  }

  const mailUser = process.env.MAIL_USER || 'pk9440736@gmail.com';
  const mailPass = process.env.MAIL_PASS || 'gpmu';
  const mailTo = process.env.MAIL_TO || 'gowsalayakumarp@gmail.com';

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: mailUser,
        pass: mailPass,
      },
    });

    await transporter.sendMail({
      from: `"Portfolio Contact" <${mailUser}>`,
      to: mailTo,
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #ede9fe; border-radius: 16px; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #6d28d9, #5b21b6); color: #ffffff; padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 20px;">New Portfolio Contact Message</h2>
          </div>
          <div style="padding: 24px; color: #1f1638; background: #faf7ff;">
            <p style="margin: 0 0 10px;"><strong>Name:</strong> ${name}</p>
            <p style="margin: 0 0 10px;"><strong>Email:</strong> ${email}</p>
            <p style="margin: 0 0 16px;"><strong>Subject:</strong> ${subject}</p>
            <div style="background: #ffffff; border: 1px solid #ddd6fe; border-radius: 12px; padding: 16px;">
              <p style="margin: 0; white-space: pre-line; line-height: 1.6;">${message}</p>
            </div>
          </div>
        </div>
      `,
    });

    return res.json({ ok: true, message: 'Message sent successfully!' });
  } catch (err) {
    console.error('Mail send error:', err?.message || err);
    return res.status(500).json({
      ok: false,
      error:
        'Could not send email via Gmail SMTP. Please verify MAIL_USER and the full 16-character Gmail App Password in .env.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`Mail API server listening on http://localhost:${PORT}`);
});
