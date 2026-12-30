import { neon } from '@neondatabase/serverless';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { name, email, phone, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email, and message are required.' });
    }

    const sql = neon(process.env.DATABASE_URL);
    await sql`
      INSERT INTO contact_messages (name, email, phone, subject, message)
      VALUES (${name.trim()}, ${email.trim()}, ${(phone || '').trim()}, ${(subject || 'Portfolio Inquiry').trim()}, ${message.trim()})
    `;

    return res.status(201).json({ success: true, message: 'Message saved!' });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ error: 'Failed to save message. Please try again.' });
  }
}