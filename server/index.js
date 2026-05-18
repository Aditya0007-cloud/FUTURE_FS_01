import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const port = process.env.PORT || 5001;
const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    const localhostRegex = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
    if (origin === frontendUrl || localhostRegex.test(origin)) {
      return callback(null, true);
    }

    return callback(new Error('Not allowed by CORS'));
  },
};

app.use(cors(corsOptions));
app.use(express.json({ limit: '20kb' }));

function isEmailConfigured() {
  const values = [
    process.env.EMAIL_HOST,
    process.env.EMAIL_USER,
    process.env.EMAIL_PASS,
    process.env.EMAIL_TO,
  ];

  const hasPlaceholder = values.some((value) => !value || value.includes('example.com'));

  return Boolean(
    !hasPlaceholder &&
      process.env.EMAIL_HOST &&
      process.env.EMAIL_USER &&
      process.env.EMAIL_PASS &&
      process.env.EMAIL_TO
  );
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function validateContact({ name, email, subject, message, botField }) {
  if (botField) return 'Spam detected.';
  if (!name?.trim()) return 'Please enter your name.';
  if (!email?.trim()) return 'Please enter your email address.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Please enter a valid email address.';
  if (!subject?.trim()) return 'Please include a subject.';
  if (!message?.trim() || message.trim().length < 15) {
    return 'Message should be at least 15 characters long.';
  }
  return '';
}

app.get('/', (req, res) => {
  res.json({ status: 'Portfolio backend is running.' });
});

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    emailConfigured: isEmailConfigured(),
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;
  const validationError = validateContact(req.body);

  if (validationError) {
    return res.status(400).json({ message: validationError });
  }

  if (!isEmailConfigured()) {
    console.log('Contact message received without SMTP configuration:', {
      name,
      email,
      subject,
      message,
    });
    return res.status(200).json({
      message: 'Message received locally. Add SMTP settings in server/.env to enable email notifications.',
    });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT || 587),
    secure: process.env.EMAIL_SECURE === 'true',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const safeName = escapeHtml(name.trim());
  const safeEmail = escapeHtml(email.trim());
  const safeSubject = escapeHtml(subject.trim());
  const safeMessage = escapeHtml(message.trim()).replaceAll('\n', '<br>');

  try {
    await transporter.sendMail({
      from: `"${safeName}" <${process.env.EMAIL_USER}>`,
      replyTo: safeEmail,
      to: process.env.EMAIL_TO,
      subject: `Portfolio Contact: ${safeSubject}`,
      html: `
        <h2>New portfolio contact message</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> ${safeEmail}</p>
        <p><strong>Subject:</strong> ${safeSubject}</p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage}</p>
      `,
    });

    return res.status(200).json({ message: 'Your message has been sent successfully!' });
  } catch (error) {
    console.error('Contact form error:', error);
    return res.status(500).json({
      message: 'Unable to send email at this time. Please try again later.',
    });
  }
});

const server = app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use. Stop the other process or change PORT.`);
    process.exit(1);
  }

  console.error('Server error:', error);
  process.exit(1);
});
