import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetch from 'node-fetch';
import crypto from 'crypto';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const PAYSTACK_SECRET_KEY = process.env.PAYSTACK_SECRET_KEY;
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || 'http://localhost:5173';

if (!PAYSTACK_SECRET_KEY) {
  console.warn('WARNING: PAYSTACK_SECRET_KEY is not set. Add it to backend/.env');
}

app.use(cors({ origin: FRONTEND_ORIGIN }));
// Keep raw body available for webhook signature verification, JSON everywhere else
app.use(
  express.json({
    verify: (req, res, buf) => {
      req.rawBody = buf;
    },
  })
);

/**
 * Step 1: Frontend calls this BEFORE opening the Paystack popup.
 * We create the transaction on Paystack's servers so the amount
 * can never be tampered with on the client, and we get back a
 * reference + authorization_url we control.
 */
app.post('/api/initialize-payment', async (req, res) => {
  try {
    const { email, amount, metadata } = req.body;

    if (!email || !amount) {
      return res.status(400).json({ error: 'email and amount are required' });
    }

    const response = await fetch('https://api.paystack.co/transaction/initialize', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${PAYSTACK_SECRET_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        amount: Math.round(amount * 100), // Paystack expects kobo (smallest unit)
        currency: process.env.PAYSTACK_CURRENCY || 'NGN',
        metadata,
      }),
    });

    const data = await response.json();

    if (!data.status) {
      return res.status(400).json({ error: data.message || 'Could not initialize payment' });
    }

    res.json({
      authorization_url: data.data.authorization_url,
      access_code: data.data.access_code,
      reference: data.data.reference,
    });
  } catch (err) {
    console.error('initialize-payment error:', err);
    res.status(500).json({ error: 'Server error initializing payment' });
  }
});

/**
 * Step 2: After the Paystack popup/redirect completes, the frontend
 * sends us the reference. We verify it directly with Paystack's
 * servers (never trust the frontend's "success" callback alone) and
 * only THEN mark the order as paid.
 */
app.get('/api/verify-payment/:reference', async (req, res) => {
  try {
    const { reference } = req.params;

    const response = await fetch(
      `https://api.paystack.co/transaction/verify/${encodeURIComponent(reference)}`,
      {
        headers: { Authorization: `Bearer ${PAYSTACK_SECRET_KEY}` },
      }
    );

    const data = await response.json();

    if (!data.status || data.data.status !== 'success') {
      return res.status(400).json({ verified: false, message: 'Payment not successful' });
    }

    // TODO: look up the order in your database by reference/metadata,
    // mark it paid, decrement stock, send confirmation email, etc.

    res.json({
      verified: true,
      amount: data.data.amount / 100,
      currency: data.data.currency,
      customer: data.data.customer,
      reference: data.data.reference,
    });
  } catch (err) {
    console.error('verify-payment error:', err);
    res.status(500).json({ error: 'Server error verifying payment' });
  }
});

/**
 * Optional but recommended: Paystack webhook. Configure this URL in
 * your Paystack dashboard so you get notified server-to-server even
 * if the customer closes the tab before the frontend can verify.
 */
app.post('/api/paystack-webhook', (req, res) => {
  const signature = req.headers['x-paystack-signature'];
  const hash = crypto
    .createHmac('sha512', PAYSTACK_SECRET_KEY)
    .update(req.rawBody)
    .digest('hex');

  if (hash !== signature) {
    return res.status(401).send('Invalid signature');
  }

  const event = req.body;
  if (event.event === 'charge.success') {
    // TODO: mark the matching order as paid using event.data.reference
    console.log('Webhook confirmed payment:', event.data.reference);
  }

  res.sendStatus(200);
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`LuchNatural backend running on http://localhost:${PORT}`);
});