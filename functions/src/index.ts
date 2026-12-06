import { onRequest } from 'firebase-functions/v2/https';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { createHmac, timingSafeEqual } from 'crypto';

initializeApp();
const db = getFirestore();

/** Paystack webhook: verify signature, then mark the order paid exactly once (idempotent). */
export const paystackWebhook = onRequest({ secrets: ['PAYSTACK_SECRET_KEY'] }, async (req, res) => {
  const secret = process.env.PAYSTACK_SECRET_KEY ?? '';
  const sig = String(req.get('x-paystack-signature') ?? '');
  const expected = createHmac('sha512', secret).update(req.rawBody).digest('hex');
  const ok = sig.length === expected.length && timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!ok) { res.status(401).send('invalid signature'); return; }

  const event = req.body;
  if (event.event !== 'charge.success') { res.status(200).send('ignored'); return; }
  const reference: string = event.data.reference;
  const orderId: string | undefined = event.data.metadata?.orderId;
  if (!orderId) { res.status(200).send('no order'); return; }

  const paymentRef = db.collection('payments').doc(reference); // doc id = reference, so replays are no-ops
  await db.runTransaction(async (t) => {
    if ((await t.get(paymentRef)).exists) return;
    const orderRef = db.collection('orders').doc(orderId);
    const order = await t.get(orderRef);
    if (!order.exists || event.data.amount !== order.data()!.total * 100) return; // amount must match the server-side total
    t.set(paymentRef, { orderId, amount: event.data.amount / 100, status: 'success', createdAt: FieldValue.serverTimestamp() });
    t.update(orderRef, { paymentStatus: 'paid', status: 'placed', updatedAt: FieldValue.serverTimestamp() });
  });
  res.status(200).send('ok');
});
