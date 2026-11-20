// src/components/ContactForm.jsx
// The enquiry form. It checks the fields in the browser, then sends the message
// by email through Web3Forms. No server code is needed.

import { useState } from 'react';

// Paste your Web3Forms access key here. You get it by email after signing up
// at web3forms.com using the advocate's email address.
const ACCESS_KEY = '84ddd680-4f25-44eb-928c-584696e98792';

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState({ type: '', text: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget; // save it before the first await
    const data = Object.fromEntries(new FormData(form));
    const phoneDigits = String(data.phone || '').replace(/\D/g, '');

    // Spam trap: real visitors never fill in the hidden "website" field
    if (data.website) {
      form.reset();
      return;
    }

    if (!data.name.trim() || phoneDigits.length < 10 || !data.message.trim()) {
      setStatus({ type: 'err', text: 'Please enter your name, a valid phone number and a message.' });
      return;
    }

    setSending(true);
    setStatus({ type: '', text: '' });

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New enquiry from your website',
          name: data.name,
          phone: data.phone,
          email: data.email || 'Not given',
          message: data.message,
        }),
      });

      const result = await res.json();
      if (!result.success) throw new Error(result.message || 'Request failed');

      form.reset();
      setStatus({ type: 'ok', text: 'Thank you. We have received your message and will contact you shortly.' });
    } catch {
      setStatus({ type: 'err', text: 'Sorry, your message could not be sent. Please call or use WhatsApp instead.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row">
        <div>
          <label htmlFor="name">Full name *</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div>
          <label htmlFor="phone">Phone number *</label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="e.g. 98765 43210" required />
        </div>
      </div>

      <div>
        <label htmlFor="email">Email (optional)</label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>

      <div>
        <label htmlFor="message">How can we help? *</label>
        <textarea
          id="message"
          name="message"
          maxLength={300}
          placeholder="Briefly describe your matter. Please do not send confidential documents here."
          required
        />
      </div>

      {/* Spam trap: hidden from people, bots often fill it in */}
      <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <p className="consent">
        By submitting, you agree to be contacted about your enquiry. Sending a message does not
        create an advocate-client relationship.
      </p>

      <button type="submit" className="btn btn-gold" disabled={sending}>
        {sending ? 'Sending...' : 'Send Message'}
      </button>

      <p className={`status ${status.type}`} role="status">{status.text}</p>
    </form>
  );
}