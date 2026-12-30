import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const ensureTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS private_vault (
      id SERIAL PRIMARY KEY,
      item_type VARCHAR(20) NOT NULL, -- 'note' or 'file'
      title TEXT NOT NULL,
      content TEXT,                   -- note text or base64 data URL for file
      mime_type TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password, action, item_type, title, content, mime_type, id } = req.body || {};

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized: Invalid admin password' });
  }

  try {
    await ensureTable();

    if (action === 'list') {
      const result = await pool.query(
        'SELECT id, item_type, title, content, mime_type, created_at FROM private_vault ORDER BY created_at DESC'
      );
      return res.status(200).json({ items: result.rows });
    }

    if (action === 'add') {
      if (!item_type || !title || !content) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      const result = await pool.query(
        'INSERT INTO private_vault (item_type, title, content, mime_type) VALUES ($1, $2, $3, $4) RETURNING id, item_type, title, content, mime_type, created_at',
        [item_type, title, content, mime_type || null]
      );
      return res.status(201).json({ item: result.rows[0] });
    }

    if (action === 'delete') {
      if (!id) {
        return res.status(400).json({ error: 'Item ID is required' });
      }
      await pool.query('DELETE FROM private_vault WHERE id = $1', [id]);
      return res.status(200).json({ deleted: true, id });
    }

    return res.status(400).json({ error: 'Invalid action' });
  } catch (err) {
    console.error('Vault API error:', err);
    return res.status(500).json({ error: 'Database error: ' + err.message });
  }
}