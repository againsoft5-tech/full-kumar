'use client';
import { useRef, useState } from 'react';
import Icon from './Icon';

export default function ContactForm() {
  const [status, setStatus] = useState({ sending: false, text: '' });

  const popup = useRef(null);
  const [sentBy, setSentBy] = useState('');

  const send = async e => {
    e.preventDefault();
    const form = e.target;
    setStatus({ sending: true, text: '' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error);
      setSentBy(new FormData(form).get('name').trim());
      form.reset();
      setStatus({ sending: false, text: '' });
      popup.current.showModal();
    } catch (error) {
      setStatus({ sending: false, text: error.message || 'The message could not be sent.' });
    }
  };

  return (
    <>
    <form className="card" onSubmit={send}>
      <div className="row">
        <label><span>Name <b className="req" aria-hidden="true">*</b></span><input name="name" required maxLength={100} placeholder="Your name" /></label>
        <label><span>Email <b className="req" aria-hidden="true">*</b></span><input name="email" type="email" required maxLength={200} placeholder="you@example.com" /></label>
      </div>
      <label><span>Phone <b className="req" aria-hidden="true">*</b></span><input name="phone" type="tel" required maxLength={20} pattern="\+?(?:[ \-\(\)]*[0-9]){7,15}[ \-\(\)]*" title="Enter a valid phone number" placeholder="01XXXXXXXXX" autoComplete="tel" /></label>
      <label><span>Subject <b className="req" aria-hidden="true">*</b></span><select name="subject" required defaultValue="">
          <option value="" disabled>Select a subject</option>
          <option>Web Development</option>
          <option>Software Development</option>
          <option>App Development</option>
        </select></label>
      <label><span>Message <b className="req" aria-hidden="true">*</b></span><textarea name="message" rows={5} required maxLength={5000} placeholder="Tell me about your project..." /></label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn primary" type="submit" disabled={status.sending}>{status.sending ? 'Sending...' : 'Send Message'}</button>
      <p className="muted tiny" role="status">{status.text}</p>
    </form>
    {/* clicking outside the box closes it too; Escape works by default */}
    <dialog ref={popup} className="popup" aria-labelledby="popup-title" onClick={e => { if (e.target === popup.current) popup.current.close(); }}>
      <div className="popup-box">
        <span className="popup-icon"><Icon name="check" size={32} /></span>
        <h3 id="popup-title">Thank you{sentBy ? `, ${sentBy}` : ''}!</h3>
        <p className="muted">Your message has been sent. I will contact you soon.</p>
        <button className="btn primary" type="button" onClick={() => popup.current.close()}>OK</button>
      </div>
    </dialog>
    </>
  );
}
