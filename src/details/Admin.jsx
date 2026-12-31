import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import './Admin.css';

const Admin = () => {
  const [password, setPassword] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [activeTab, setActiveTab] = useState('messages'); // 'messages' | 'vault'
  const [vaultFilter, setVaultFilter] = useState('notes'); // 'notes' | 'images' | 'videos'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Messages state
  const [messages, setMessages] = useState([]);

  // Vault state
  const [vaultItems, setVaultItems] = useState([]);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [vaultStatus, setVaultStatus] = useState('');
  const [vaultBusy, setVaultBusy] = useState(false);

  const loadVault = async (pwd) => {
    const res = await fetch('/api/admin/vault', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: pwd, action: 'list' }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Could not load vault');
    setVaultItems(data.items || []);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Unauthorized');
      setMessages(data.messages || []);
      await loadVault(password);
      setUnlocked(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNote = async (e) => {
    e.preventDefault();
    if (!noteTitle.trim() || !noteContent.trim()) return;
    setVaultBusy(true);
    setVaultStatus('');
    try {
      const res = await fetch('/api/admin/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          action: 'add',
          item_type: 'note',
          title: noteTitle.trim(),
          content: noteContent.trim(),
          mime_type: 'text/plain',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save note');
      setVaultItems((prev) => [data.item, ...prev]);
      setNoteTitle('');
      setNoteContent('');
      setVaultFilter('notes');
      setVaultStatus('Note saved to Neon Postgres.');
    } catch (err) {
      setVaultStatus(`Error: ${err.message}`);
    } finally {
      setVaultBusy(false);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setVaultBusy(true);
    setVaultStatus(`Preparing upload for "${file.name}"...`);

    try {
      // 1. Ask Vercel for a presigned R2 upload URL
      const presignRes = await fetch('/api/admin/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          action: 'presign',
          fileName: file.name,
          mime_type: file.type || 'application/octet-stream',
        }),
      });
      const presignData = await presignRes.json();
      if (!presignRes.ok) throw new Error(presignData.error || 'Could not get upload URL');

      // 2. Upload file DIRECTLY from browser to Cloudflare R2 (bypasses Vercel 4.5MB limit)
      setVaultStatus(`Uploading "${file.name}" (${(file.size / (1024 * 1024)).toFixed(1)} MB) to R2...`);
      const uploadRes = await fetch(presignData.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': file.type || 'application/octet-stream' },
        body: file,
      });
      if (!uploadRes.ok) throw new Error(`R2 upload failed (${uploadRes.status})`);

      // 3. Save only the metadata + R2 key in Neon Postgres
      const saveRes = await fetch('/api/admin/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          password,
          action: 'add',
          item_type: 'file',
          title: file.name,
          content: presignData.key,
          mime_type: file.type || 'application/octet-stream',
        }),
      });
      const saveData = await saveRes.json();
      if (!saveRes.ok) throw new Error(saveData.error || 'Failed to save metadata');

      setVaultItems((prev) => [saveData.item, ...prev]);
      if (file.type?.startsWith('image/')) {
        setVaultFilter('images');
      } else if (file.type?.startsWith('video/')) {
        setVaultFilter('videos');
      }
      setVaultStatus(`Uploaded "${file.name}" to Cloudflare R2!`);
    } catch (err) {
      setVaultStatus(`Error: ${err.message}`);
    } finally {
      setVaultBusy(false);
      e.target.value = '';
    }
  };

  const handleDeleteVaultItem = async (id) => {
    setVaultBusy(true);
    setVaultStatus('');
    try {
      const res = await fetch('/api/admin/vault', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password, action: 'delete', id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setVaultItems((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setVaultStatus(`Error: ${err.message}`);
    } finally {
      setVaultBusy(false);
    }
  };

  const exportCSV = () => {
    if (!messages.length) return;
    const headers = ['Date', 'Name', 'Email', 'Phone', 'Subject', 'Message'];
    const rows = messages.map((m) => [
      new Date(m.created_at).toLocaleString(),
      m.name,
      m.email,
      m.phone || '',
      m.subject || '',
      (m.message || '').replace(/\n/g, ' '),
    ]);
    const csv = [headers, ...rows]
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio_messages.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const exportExcel = () => {
    if (!messages.length) return;
    const sheetData = messages.map((m) => ({
      Date: new Date(m.created_at).toLocaleString(),
      Name: m.name,
      Email: m.email,
      Phone: m.phone || '',
      Subject: m.subject || '',
      Message: m.message,
    }));
    const ws = XLSX.utils.json_to_sheet(sheetData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Messages');
    XLSX.writeFile(wb, 'portfolio_messages.xlsx');
  };

  // Split vault items into 3 categories
  const noteItems = vaultItems.filter((item) => item.item_type === 'note');
  const imageItems = vaultItems.filter(
    (item) => item.item_type === 'file' && item.mime_type?.startsWith('image/')
  );
  const videoItems = vaultItems.filter(
    (item) => item.item_type === 'file' && item.mime_type?.startsWith('video/')
  );

  const displayedVaultItems =
    vaultFilter === 'notes'
      ? noteItems
      : vaultFilter === 'images'
      ? imageItems
      : videoItems;

  if (!unlocked) {
    return (
      <main className="admin-login-page">
        <div className="admin-login-card">
          <div className="card-badge">Restricted</div>
          <h1>Admin Login</h1>
          <form onSubmit={handleLogin} className="admin-login-form">
            <div className="form-group">
              <label htmlFor="admin-pass">Password</label>
              <input
                id="admin-pass"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
              />
            </div>
            {error && <p className="admin-error">{error}</p>}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Unlocking...' : 'Unlock Dashboard'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="admin-page-container">
      {/* Main Tabs */}
      <div className="admin-tabs">
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'messages' ? 'active' : ''}`}
          onClick={() => setActiveTab('messages')}
        >
          📬 Messages ({messages.length})
        </button>
        <button
          type="button"
          className={`admin-tab-btn ${activeTab === 'vault' ? 'active' : ''}`}
          onClick={() => setActiveTab('vault')}
        >
          🗂️ Private Folder ({vaultItems.length})
        </button>
      </div>

      {/* Tab 1: Contact Messages */}
      {activeTab === 'messages' && (
        <section className="admin-card">
          <div className="admin-card-header">
            <div>
              <div className="card-badge">Neon Postgres</div>
              <h2>Contact Messages ({messages.length})</h2>
            </div>
            <div className="admin-actions">
              <button type="button" onClick={exportCSV} className="admin-btn outline">Export CSV</button>
              <button type="button" onClick={exportExcel} className="admin-btn filled">Export Excel (.xlsx)</button>
            </div>
          </div>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Subject</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((m) => (
                  <tr key={m.id}>
                    <td className="nowrap">{new Date(m.created_at).toLocaleString()}</td>
                    <td>{m.name}</td>
                    <td>{m.email}</td>
                    <td>{m.phone || '—'}</td>
                    <td>{m.subject || '—'}</td>
                    <td>{m.message}</td>
                  </tr>
                ))}
                {!messages.length && (
                  <tr>
                    <td colSpan={6} className="admin-empty">No messages yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Tab 2: Private Folder (Notes | Images | Videos) */}
      {activeTab === 'vault' && (
        <div className="admin-vault-grid">
          {/* Left: Notepad & R2 Upload Form */}
          <section className="admin-card">
            <div className="card-badge">Private Notepad</div>
            <h2>Add Note</h2>
            <form onSubmit={handleSaveNote} className="admin-vault-form">
              <input
                type="text"
                required
                placeholder="Note title (e.g. Server IP / Reminder)"
                value={noteTitle}
                onChange={(e) => setNoteTitle(e.target.value)}
              />
              <textarea
                rows={5}
                required
                placeholder="Write your private note or snippet..."
                value={noteContent}
                onChange={(e) => setNoteContent(e.target.value)}
              />
              <button type="submit" className="admin-btn filled" disabled={vaultBusy}>
                {vaultBusy ? 'Saving...' : 'Save Note'}
              </button>
            </form>

            <hr className="admin-divider" />

            <div className="card-badge">Cloudflare R2 Storage</div>
            <h2>Upload Image, File or Video</h2>
            <label className="admin-upload-box">
              <input type="file" onChange={handleFileUpload} disabled={vaultBusy} />
              <span>📎 Click to choose any image, file, or video</span>
            </label>

            {vaultStatus && <p className="admin-status">{vaultStatus}</p>}
          </section>

          {/* Right: 3 Sub-Tabs for Stored Items */}
          <section className="admin-card">
            <div className="card-badge">Stored Items</div>
            <h2>My Vault ({vaultItems.length})</h2>

            <div className="admin-tabs" style={{ marginBottom: '16px' }}>
              <button
                type="button"
                className={`admin-tab-btn ${vaultFilter === 'notes' ? 'active' : ''}`}
                onClick={() => setVaultFilter('notes')}
              >
                📝 Notes ({noteItems.length})
              </button>
              <button
                type="button"
                className={`admin-tab-btn ${vaultFilter === 'images' ? 'active' : ''}`}
                onClick={() => setVaultFilter('images')}
              >
                🖼️ Images ({imageItems.length})
              </button>
              <button
                type="button"
                className={`admin-tab-btn ${vaultFilter === 'videos' ? 'active' : ''}`}
                onClick={() => setVaultFilter('videos')}
              >
                🎬 Videos ({videoItems.length})
              </button>
            </div>

            <div className="vault-items-list">
              {displayedVaultItems.map((item) => (
                <article key={item.id} className="vault-item-card">
                  <div className="vault-item-head">
                    <strong>
                      {item.item_type === 'note' ? '📝' : item.mime_type?.startsWith('video/') ? '🎬' : '🖼️'} {item.title}
                    </strong>
                    <button
                      type="button"
                      className="vault-del-btn"
                      onClick={() => handleDeleteVaultItem(item.id)}
                      disabled={vaultBusy}
                    >
                      Delete
                    </button>
                  </div>
                  <span className="vault-date">{new Date(item.created_at).toLocaleString()}</span>

                  {item.item_type === 'note' ? (
                    <pre className="vault-note-body">{item.content}</pre>
                  ) : item.mime_type?.startsWith('image/') ? (
                    <div className="vault-file-preview">
                      <img src={item.view_url || item.content} alt={item.title} />
                      <a href={item.view_url || item.content} download={item.title} className="admin-btn outline">
                        Download Image
                      </a>
                    </div>
                  ) : (
                    <div className="vault-file-preview">
                      <video
                        src={item.view_url || item.content}
                        controls
                        style={{ maxWidth: '100%', maxHeight: '320px', borderRadius: '8px' }}
                      />
                      <a href={item.view_url || item.content} download={item.title} className="admin-btn outline">
                        Download Video
                      </a>
                    </div>
                  )}
                </article>
              ))}

              {!displayedVaultItems.length && (
                <p className="admin-empty">No {vaultFilter} saved yet.</p>
              )}
            </div>
          </section>
        </div>
      )}
    </main>
  );
};

export default Admin;