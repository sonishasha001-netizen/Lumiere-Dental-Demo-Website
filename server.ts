import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import express from 'express';
import {createServer as createViteServer} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.resolve(__dirname, '.data');
const APPOINTMENTS_FILE = path.join(DATA_DIR, 'appointments.json');
const CONTACT_FILE = path.join(DATA_DIR, 'contact_enquiries.json');

const ALLOWED_TREATMENTS = new Set([
  'Teeth Whitening',
  'Veneers',
  'Dental Implants',
  'Clear Aligners',
  'Dental Crowns',
  'Dental Check-up',
  'Gum Care',
  'Kids Dentistry',
]);

const ALLOWED_TIMES = new Set([
  '08:30 AM',
  '09:30 AM',
  '10:30 AM',
  '11:30 AM',
  '01:00 PM',
  '02:30 PM',
  '04:00 PM',
  '05:30 PM',
]);

// In-memory CSRF tokens (issued with short TTL) and simple IP rate limit map
const issuedCsrfTokens = new Map<string, number>();
const rateLimitBuckets = new Map<string, number[]>();

function issueCsrfToken(): string {
  const now = Date.now();
  for (const [tok, exp] of issuedCsrfTokens.entries()) {
    if (exp < now) issuedCsrfTokens.delete(tok);
  }
  const token = crypto.randomBytes(32).toString('hex');
  issuedCsrfTokens.set(token, now + 2 * 60 * 60 * 1000);
  return token;
}

function verifyCsrfToken(token: unknown): boolean {
  if (typeof token !== 'string' || !token) return false;
  const expiresAt = issuedCsrfTokens.get(token);
  if (!expiresAt || expiresAt < Date.now()) {
    issuedCsrfTokens.delete(token);
    return false;
  }
  return true;
}

function cleanText(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function isValidPhone(phone: string): boolean {
  if (!/^\+?[\d\s\-()]{7,22}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

function isValidEmail(email: string): boolean {
  return email.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isFutureOrTodayDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return false;
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return dt >= today;
}

function checkRateLimit(key: string): boolean {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const list = (rateLimitBuckets.get(key) ?? []).filter((ts) => now - ts < windowMs);
  if (list.length >= 10) {
    rateLimitBuckets.set(key, list);
    return false;
  }
  list.push(now);
  rateLimitBuckets.set(key, list);
  return true;
}

async function appendRecord(filePath: string, record: Record<string, unknown>): Promise<void> {
  await fs.mkdir(DATA_DIR, {recursive: true});
  let existing: Record<string, unknown>[] = [];
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) existing = parsed;
  } catch {
    existing = [];
  }
  existing.push(record);
  const tmpFile = `${filePath}.tmp`;
  await fs.writeFile(tmpFile, JSON.stringify(existing, null, 2), 'utf8');
  await fs.rename(tmpFile, filePath);
}

async function startServer() {
  const app = express();
  app.use(express.json({limit: '64kb'}));

  app.get('/api/csrf', (_req, res) => {
    res.json({token: issueCsrfToken(), renderedAt: Math.floor(Date.now() / 1000)});
  });

  app.post('/api/appointments', async (req, res) => {
    const body = req.body ?? {};
    if (!verifyCsrfToken(body.csrfToken)) {
      res.status(403).json({errors: ['Security verification expired. Please refresh and try again.']});
      return;
    }
    if (body.websiteUrl) {
      res.status(400).json({errors: ['Submission could not be verified.']});
      return;
    }
    const clientIp = req.ip || 'local';
    if (!checkRateLimit(`appt:${clientIp}`)) {
      res.status(429).json({errors: ['Too many submissions. Please wait a few minutes before trying again.']});
      return;
    }

    const patientName = cleanText(body.patientName, 120);
    const phone = cleanText(body.phone, 32);
    const email = cleanText(body.email, 160);
    const treatment = cleanText(body.treatment, 80);
    const preferredDate = cleanText(body.preferredDate, 10);
    const preferredTime = cleanText(body.preferredTime, 24);
    const message = cleanText(body.message, 2000);

    const errors: string[] = [];
    if (patientName.length < 2) errors.push('Please enter the patient’s full name.');
    if (!isValidPhone(phone)) errors.push('Please enter a valid phone number.');
    if (email !== '' && !isValidEmail(email)) errors.push('Please enter a valid email address or leave it blank.');
    if (!ALLOWED_TREATMENTS.has(treatment)) errors.push('Please select a valid treatment.');
    if (!isFutureOrTodayDate(preferredDate)) errors.push('Please select today or a future preferred date.');
    if (!ALLOWED_TIMES.has(preferredTime)) errors.push('Please select a preferred time slot.');

    if (errors.length > 0) {
      res.status(400).json({errors});
      return;
    }

    try {
      const record = {
        id: crypto.randomUUID(),
        patient_name: patientName,
        phone,
        email: email || null,
        treatment,
        preferred_date: preferredDate,
        preferred_time: preferredTime,
        message: message || null,
        status: 'pending',
        created_at: new Date().toISOString(),
      };
      await appendRecord(APPOINTMENTS_FILE, record);
      res.status(201).json({
        message: 'Your appointment request has been recorded. Our reception team will review availability and contact you to confirm your slot.',
        csrfToken: issueCsrfToken(),
      });
    } catch {
      res.status(500).json({errors: ['Unable to save your appointment request right now. Please try again.']});
    }
  });

  app.post('/api/contact', async (req, res) => {
    const body = req.body ?? {};
    if (!verifyCsrfToken(body.csrfToken)) {
      res.status(403).json({errors: ['Security verification expired. Please refresh and try again.']});
      return;
    }
    if (body.websiteUrl) {
      res.status(400).json({errors: ['Submission could not be verified.']});
      return;
    }
    const clientIp = req.ip || 'local';
    if (!checkRateLimit(`contact:${clientIp}`)) {
      res.status(429).json({errors: ['Too many submissions. Please wait a few minutes before trying again.']});
      return;
    }

    const name = cleanText(body.name, 120);
    const phone = cleanText(body.phone, 32);
    const email = cleanText(body.email, 160);
    const subject = cleanText(body.subject, 180);
    const message = cleanText(body.message, 2000);

    const errors: string[] = [];
    if (name.length < 2) errors.push('Please enter your full name.');
    if (!isValidPhone(phone)) errors.push('Please enter a valid contact phone number.');
    if (!isValidEmail(email)) errors.push('Please enter a valid email address.');
    if (subject.length < 3) errors.push('Please provide a brief subject for your enquiry.');
    if (message.length < 10) errors.push('Please enter a message of at least 10 characters.');

    if (errors.length > 0) {
      res.status(400).json({errors});
      return;
    }

    try {
      const record = {
        id: crypto.randomUUID(),
        name,
        phone,
        email,
        subject,
        message,
        status: 'new',
        created_at: new Date().toISOString(),
      };
      await appendRecord(CONTACT_FILE, record);
      res.status(201).json({
        message: 'Thank you. Your enquiry has been recorded and our team will follow up shortly.',
        csrfToken: issueCsrfToken(),
      });
    } catch {
      res.status(500).json({errors: ['Unable to save your enquiry right now. Please try again.']});
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: {middlewareMode: true},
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

  app.listen(3000, '0.0.0.0', () => {
    console.log('Lumière Dental preview listening on http://0.0.0.0:3000');
  });
}

startServer();
