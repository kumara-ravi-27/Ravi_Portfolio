import React, { useState } from 'react';
import * as XLSX from 'xlsx';

const Admin = () => {
  const [password, setPassword] = useState('');
  const [messages, setMessages] = useState([]);
  const [unlocked, setUnlocked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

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
      setUnlocked(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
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

  if (!unlocked) {
    return (
      <main className="cv-download-page">
        <div className="cv-portal-card" style={{ maxWidth: 420 }}>
          <div className="card-badge">Restricted</div>
          <h1 className="cv-heading">Admin Login</h1>
          <form onSubmit={handleLogin} className="contact-form">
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
            {error && <p style={{ color: '#f87171', margin: 0 }}>{error}</p>}
            <button type="submit" className="submit-btn" disabled={loading}>
              {loading ? 'Checking...' : 'Unlock Messages'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="about-page-container">
      <section className="about-card">
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, marginBottom: 16 }}>
          <div>
            <div className="card-badge">Neon Postgres</div>
            <h2>Contact Messages ({messages.length})</h2>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button onClick={exportCSV} className="btn-portal outline">Export CSV</button>
            <button onClick={exportExcel} className="btn-portal filled">Export Excel (.xlsx)</button>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)', textAlign: 'left' }}>
                <th style={{ padding: '10px 8px' }}>Date</th>
                <th style={{ padding: '10px 8px' }}>Name</th>
                <th style={{ padding: '10px 8px' }}>Email</th>
                <th style={{ padding: '10px 8px' }}>Phone</th>
                <th style={{ padding: '10px 8px' }}>Subject</th>
                <th style={{ padding: '10px 8px' }}>Message</th>
              </tr>
            </thead>
            <tbody>
              {messages.map((m) => (
                <tr key={m.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '10px 8px', whiteSpace: 'nowrap' }}>
                    {new Date(m.created_at).toLocaleString()}
                  </td>
                  <td style={{ padding: '10px 8px' }}>{m.name}</td>
                  <td style={{ padding: '10px 8px' }}>{m.email}</td>
                  <td style={{ padding: '10px 8px' }}>{m.phone || '—'}</td>
                  <td style={{ padding: '10px 8px' }}>{m.subject || '—'}</td>
                  <td style={{ padding: '10px 8px' }}>{m.message}</td>
                </tr>
              ))}
              {!messages.length && (
                <tr>
                  <td colSpan={6} style={{ padding: 20, textAlign: 'center', color: 'var(--text-secondary)' }}>
                    No messages yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
};

export default Admin;