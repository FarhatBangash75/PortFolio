require('dotenv').config();

const crypto = require('crypto');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');

const app = express();
const PORT = Number(process.env.PORT) || 5050;
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT || 'farhatirshat4347855@gmail.com';
const GMAIL_USER = process.env.GMAIL_USER || RECIPIENT_EMAIL;
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD || '';

const allowedOrigins = (process.env.ALLOWED_ORIGIN || 'http://localhost:3000,https://farhatbangash75.github.io')
  .split(',')
  .map((o) => o.trim())
  .filter(Boolean);

app.use(helmet());
app.use(express.json({ limit: '32kb' }));
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS'));
    },
    methods: ['GET', 'POST', 'OPTIONS'],
  })
);

// IP-based rate limiter to block automated spam bursts
const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many contact requests from this IP. Please wait 15 minutes before trying again.',
  },
});

// In-memory duplicate submission prevention (10-minute TTL)
const recentSubmissions = new Map();
const DUPLICATE_TTL_MS = 10 * 60 * 1000;

function cleanupExpiredSubmissions() {
  const now = Date.now();
  for (const [hash, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp > DUPLICATE_TTL_MS) {
      recentSubmissions.delete(hash);
    }
  }
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function validatePayload(body) {
  const errors = {};
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = 'Full name must be between 2 and 100 characters.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 150) {
    errors.email = 'Please provide a valid email address.';
  }

  if (subject.length < 3 || subject.length > 150) {
    errors.subject = 'Subject must be between 3 and 150 characters.';
  }

  if (message.length < 10 || message.length > 4000) {
    errors.message = 'Message must be between 10 and 4000 characters.';
  }

  return {
    errors,
    clean: { fullName, email, subject, message },
  };
}

function createTransporter() {
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: GMAIL_USER,
      pass: GMAIL_APP_PASSWORD,
    },
  });
}

app.get('/api/health', (_req, res) => {
  const configured = Boolean(GMAIL_USER && GMAIL_APP_PASSWORD);
  res.json({
    status: 'ok',
    emailConfigured: configured,
    recipient: RECIPIENT_EMAIL,
  });
});

app.post('/api/contact', contactRateLimiter, async (req, res) => {
  cleanupExpiredSubmissions();

  const { errors, clean } = validatePayload(req.body || {});

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      success: false,
      error: 'Please check the form fields and correct any validation errors.',
      fields: errors,
    });
  }

  const payloadHash = crypto
    .createHash('sha256')
    .update(`${clean.email.toLowerCase()}|${clean.subject.toLowerCase()}|${clean.message}`)
    .digest('hex');

  if (recentSubmissions.has(payloadHash)) {
    return res.status(409).json({
      success: false,
      error: 'This exact message was already submitted recently. Please wait before resending.',
    });
  }

  const transporter = createTransporter();
  if (!transporter) {
    return res.status(503).json({
      success: false,
      error:
        'Email service is not configured on the server yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in server/.env.',
    });
  }

  const safeName = escapeHtml(clean.fullName);
  const safeEmail = escapeHtml(clean.email);
  const safeSubject = escapeHtml(clean.subject);
  const safeMessage = escapeHtml(clean.message).replace(/\n/g, '<br />');
  const submittedAt = new Date().toUTCString();

  const mailOptions = {
    from: `"Portfolio Contact — ${clean.fullName.replace(/"/g, '')}" <${GMAIL_USER}>`,
    to: RECIPIENT_EMAIL,
    replyTo: `${clean.fullName.replace(/"/g, '')} <${clean.email}>`,
    subject: `[Portfolio Inquiry] ${clean.subject}`,
    text: [
      'New message submitted via your Portfolio Contact Form',
      '--------------------------------------------------',
      `Full Name: ${clean.fullName}`,
      `Email Address: ${clean.email}`,
      `Subject: ${clean.subject}`,
      `Submitted At: ${submittedAt}`,
      '',
      'Message:',
      clean.message,
    ].join('\n'),
    html: `
      <div style="font-family: Inter, Segoe UI, Arial, sans-serif; max-width: 640px; margin: 0 auto; background: #0f172a; color: #f8fafc; border-radius: 12px; overflow: hidden; border: 1px solid #1e293b;">
        <div style="background: linear-gradient(135deg, #0284c7, #6366f1); padding: 24px 28px;">
          <h2 style="margin: 0; font-size: 20px; color: #ffffff;">New Portfolio Contact Inquiry</h2>
          <p style="margin: 6px 0 0; font-size: 13px; color: #e0f2fe;">Direct delivery from your portfolio contact form</p>
        </div>
        <div style="padding: 28px;">
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; width: 130px; font-size: 13px;">Full Name</td>
              <td style="padding: 8px 0; color: #f8fafc; font-weight: 600; font-size: 14px;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;">Email Address</td>
              <td style="padding: 8px 0; font-size: 14px;"><a href="mailto:${safeEmail}" style="color: #38bdf8; text-decoration: none;">${safeEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;">Subject</td>
              <td style="padding: 8px 0; color: #f8fafc; font-weight: 600; font-size: 14px;">${safeSubject}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94a3b8; font-size: 13px;">Received</td>
              <td style="padding: 8px 0; color: #cbd5e1; font-size: 13px;">${escapeHtml(submittedAt)}</td>
            </tr>
          </table>
          <div style="background: #020617; border: 1px solid #1e293b; border-radius: 8px; padding: 18px;">
            <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.06em; color: #38bdf8; margin-bottom: 10px;">Message</div>
            <div style="font-size: 14px; line-height: 1.65; color: #e2e8f0;">${safeMessage}</div>
          </div>
        </div>
      </div>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    recentSubmissions.set(payloadHash, Date.now());
    return res.status(200).json({
      success: true,
      message: 'Your message has been delivered directly to Farhat Irshad’s Gmail inbox.',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('Nodemailer send failed:', error);
    return res.status(502).json({
      success: false,
      error: 'Unable to send email through Gmail SMTP right now. Please try again or reach out via Gmail/WhatsApp directly.',
    });
  }
});

app.use((err, _req, res, _next) => {
  if (err && err.message === 'Origin not allowed by CORS') {
    return res.status(403).json({ success: false, error: 'CORS origin not permitted.' });
  }
  return res.status(500).json({ success: false, error: 'Unexpected server error.' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Portfolio Contact API listening on http://localhost:${PORT}`);
  });
}

module.exports = app;
