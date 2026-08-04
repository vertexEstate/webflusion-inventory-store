import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.BOOKING_PORT || 3001;
const BOOKINGS_FILE = path.join(__dirname, 'bookings.json');

app.use(cors());
app.use(express.json({ limit: '2mb' }));

function loadBookings() {
  try {
    if (fs.existsSync(BOOKINGS_FILE)) {
      return JSON.parse(fs.readFileSync(BOOKINGS_FILE, 'utf-8'));
    }
  } catch {
    /* empty */
  }
  return [];
}

function saveBooking(record) {
  const all = loadBookings();
  all.unshift(record);
  fs.writeFileSync(BOOKINGS_FILE, JSON.stringify(all, null, 2));
}

async function sendSms(phone, message) {
  const accountSid = process.env.TWILIO_ACCOUNT_SID;
  const authToken = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;

  if (!accountSid || !authToken || !from) {
    console.log('[SMS demo]', phone, message);
    return false;
  }

  const auth = Buffer.from(`${accountSid}:${authToken}`).toString('base64');
  const body = new URLSearchParams({ To: phone, From: from, Body: message });

  const res = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${auth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body,
  });

  if (!res.ok) {
    const err = await res.text();
    console.error('[Twilio error]', err);
    return false;
  }
  return true;
}

app.post('/api/booking', async (req, res) => {
  try {
    const record = req.body;
    if (!record?.answers?.phone || !record?.answers?.fullName) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    saveBooking({
      id: record.id,
      createdAt: record.createdAt ?? Date.now(),
      answers: record.answers,
      templateName: record.templateName,
      templatePrice: record.templatePrice,
      clientSignedName: record.clientSignedName,
    });

    const smsMessage =
      record.smsMessage ||
      `Webflusion: Hi ${record.answers.fullName.split(' ')[0]}! Your booking is CONFIRMED. Ref: ${record.id}. We'll contact you within 24 hours.`;

    const smsSent = await sendSms(record.answers.phone, smsMessage);

    console.log(`[Booking] ${record.id} from ${record.answers.fullName} — SMS ${smsSent ? 'sent' : 'logged'}`);

    res.json({
      success: true,
      bookingId: record.id,
      smsSent,
      smsMessage,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Booking failed' });
  }
});

app.get('/api/bookings', (_req, res) => {
  res.json(loadBookings());
});

app.listen(PORT, () => {
  console.log(`Webflusion booking API running on http://localhost:${PORT}`);
  if (!process.env.TWILIO_ACCOUNT_SID) {
    console.log('Tip: Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_PHONE_NUMBER for live SMS');
  }
});
