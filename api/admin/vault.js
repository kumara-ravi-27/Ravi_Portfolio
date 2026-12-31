const { Pool } = require('pg');
const { S3Client, PutObjectCommand, GetObjectCommand, DeleteObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  },
});

const BUCKET = process.env.R2_BUCKET_NAME;

const ensureTable = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS private_vault (
      id SERIAL PRIMARY KEY,
      item_type VARCHAR(20) NOT NULL, -- 'note' or 'file'
      title TEXT NOT NULL,
      content TEXT,                   -- note text OR R2 object key for files
      mime_type TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
  `);
};

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { password, action, item_type, title, content, mime_type, id, fileName } = req.body || {};

  if (!password || password !== process.env.ADMIN_PASSWORD) {
    return res.status(401).json({ error: 'Unauthorized: Invalid admin password' });
  }

  try {
    await ensureTable();

    // 1. List all notes + files (with temporary 1-hour signed GET URLs for R2 files)
    if (action === 'list') {
      const result = await pool.query(
        'SELECT id, item_type, title, content, mime_type, created_at FROM private_vault ORDER BY created_at DESC'
      );

      const items = await Promise.all(
        result.rows.map(async (row) => {
          if (row.item_type === 'file' && row.content && !row.content.startsWith('data:')) {
            const viewUrl = await getSignedUrl(
              r2,
              new GetObjectCommand({ Bucket: BUCKET, Key: row.content }),
              { expiresIn: 3600 }
            );
            return { ...row, view_url: viewUrl };
          }
          return { ...row, view_url: row.content };
        })
      );

      return res.status(200).json({ items });
    }

    // 2. Generate a presigned PUT URL so the browser uploads 50MB+ directly to R2
    if (action === 'presign') {
      if (!fileName || !mime_type) {
        return res.status(400).json({ error: 'fileName and mime_type are required' });
      }
      const safeName = fileName.replace(/[^a-zA-Z0-9._-]/g, '_');
      const key = `vault/${Date.now()}-${safeName}`;

      const uploadUrl = await getSignedUrl(
        r2,
        new PutObjectCommand({
          Bucket: BUCKET,
          Key: key,
          ContentType: mime_type,
        }),
        { expiresIn: 900 } // 15 minutes
      );

      return res.status(200).json({ uploadUrl, key });
    }

    // 3. Save a note OR file metadata (R2 object key) to Neon
    if (action === 'add') {
      if (!item_type || !title || !content) {
        return res.status(400).json({ error: 'Missing required fields' });
      }
      const result = await pool.query(
        'INSERT INTO private_vault (item_type, title, content, mime_type) VALUES ($1, $2, $3, $4) RETURNING id, item_type, title, content, mime_type, created_at',
        [item_type, title, content, mime_type || null]
      );
      const item = result.rows[0];

      if (item.item_type === 'file' && !item.content.startsWith('data:')) {
        item.view_url = await getSignedUrl(
          r2,
          new GetObjectCommand({ Bucket: BUCKET, Key: item.content }),
          { expiresIn: 3600 }
        );
      } else {
        item.view_url = item.content;
      }

      return res.status(201).json({ item });
    }

    // 4. Delete item from Neon (and R2 if it is an R2 object)
    if (action === 'delete') {
      if (!id) return res.status(400).json({ error: 'Item ID is required' });

      const found = await pool.query('SELECT item_type, content FROM private_vault WHERE id = $1', [id]);
      if (found.rows.length > 0) {
        const row = found.rows[0];
        if (row.item_type === 'file' && row.content && !row.content.startsWith('data:')) {
          await r2.send(new DeleteObjectCommand({ Bucket: BUCKET, Key: row.content }));
        }
      }

      await pool.query('DELETE FROM private_vault WHERE id = $1', [id]);
      return res.status(200).json({ deleted: true, id });
    }

    return res.status(400).json({ error: 'Invalid action' });
  } catch (err) {
    console.error('Vault API error:', err);
    return res.status(500).json({ error: 'Server error: ' + err.message });
  }
};