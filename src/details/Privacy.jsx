import React from 'react';
import './Privacy.css';

const Privacy = () => {
  return (
    <main className="privacy-page-container">
      <section className="privacy-card">
        <div className="card-badge">Privacy Policy</div>
        <h2>Data & Privacy Notice</h2>
        <p className="card-desc">
          Last updated: December 2026
        </p>

        <div className="privacy-content">
          <h3>Information You Submit</h3>
          <p>
            When you send a message through the Contact form, your name, email address, optional phone number,
            subject, and message are stored securely in a private PostgreSQL database solely so I can respond to your inquiry.
          </p>

          <h3>How Your Data Is Protected</h3>
          <p>
            Submitted messages are never displayed publicly, sold, or shared with third parties. Access to the
            stored message table is restricted exclusively to the site owner through an authenticated administrative interface.
          </p>

          <h3>Contact & Removal Requests</h3>
          <p>
            If you would like any message you submitted removed, email me directly at{' '}
            <a href="mailto:ravikumarthota1998@gmail.com">ravikumarthota1998@gmail.com</a>.
          </p>
        </div>
      </section>
    </main>
  );
};

export default Privacy;