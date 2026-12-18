import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import express from 'express';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const DATA_DIR = path.resolve(__dirname, 'data');
const SUBMISSIONS_FILE = path.join(DATA_DIR, 'submissions.json');

interface SubmissionRecord {
  referenceId: string;
  type: 'contact' | 'consultation';
  createdAt: string;
  name: string;
  phone: string;
  email: string;
  message?: string;
  service?: string;
  preferredWindow?: string;
  notes?: string;
}

function appendSubmission(record: SubmissionRecord): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  let existing: SubmissionRecord[] = [];
  if (fs.existsSync(SUBMISSIONS_FILE)) {
    try {
      const raw = fs.readFileSync(SUBMISSIONS_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        existing = parsed;
      }
    } catch {
      existing = [];
    }
  }
  existing.push(record);
  fs.writeFileSync(SUBMISSIONS_FILE, JSON.stringify(existing, null, 2), 'utf8');
}

function generateReferenceId(prefix: string): string {
  const randomPart = Math.random().toString(36).substring(2, 7).toUpperCase();
  const timePart = Date.now().toString().slice(-4);
  return `${prefix}-${timePart}${randomPart}`;
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'active-inclusive-therapy-clinic' });
  });

  app.post('/api/contact', (req, res) => {
    const { name, phone, email, message } = req.body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    if (
      typeof phone !== 'string' ||
      phone.replace(/[^\d+]/g, '').length < 7
    ) {
      res.status(400).json({ error: 'Please provide a valid phone number.' });
      return;
    }
    if (
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }
    if (typeof message !== 'string' || message.trim().length < 10) {
      res
        .status(400)
        .json({ error: 'Please include a message of at least 10 characters.' });
      return;
    }

    const referenceId = generateReferenceId('AIT-INQ');
    appendSubmission({
      referenceId,
      type: 'contact',
      createdAt: new Date().toISOString(),
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      message: message.trim(),
    });

    res.status(201).json({
      success: true,
      referenceId,
      message:
        'Thank you. Your inquiry has been received and recorded by our clinic desk.',
    });
  });

  app.post('/api/consultations', (req, res) => {
    const { name, phone, email, service, preferredWindow, notes } =
      req.body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2) {
      res.status(400).json({ error: 'Please provide your full name.' });
      return;
    }
    if (
      typeof phone !== 'string' ||
      phone.replace(/[^\d+]/g, '').length < 7
    ) {
      res.status(400).json({ error: 'Please provide a valid phone number.' });
      return;
    }
    if (
      typeof email === 'string' &&
      email.trim().length > 0 &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      res.status(400).json({ error: 'Please provide a valid email address.' });
      return;
    }

    const referenceId = generateReferenceId('AIT-CON');
    appendSubmission({
      referenceId,
      type: 'consultation',
      createdAt: new Date().toISOString(),
      name: name.trim(),
      phone: phone.trim(),
      email: typeof email === 'string' ? email.trim() : '',
      service: typeof service === 'string' ? service.trim() : 'Physical Therapy',
      preferredWindow:
        typeof preferredWindow === 'string' ? preferredWindow.trim() : 'Flexible',
      notes: typeof notes === 'string' ? notes.trim() : '',
    });

    res.status(201).json({
      success: true,
      referenceId,
      message:
        'Thank you. Your consultation request has been logged by our clinic desk.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
