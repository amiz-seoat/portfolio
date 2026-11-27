// Vercel serverless function: forwards contact form messages to FormSubmit.
// FormSubmit activates each sending website separately. The form is activated
// for ACTIVATED_ORIGIN, so this function sends as that origin, whichever
// domain the visitor is using.
const RECIPIENT = 'abduselammiz6@gmail.com';
const ACTIVATED_ORIGIN = 'https://portfolio-beta-opal-43.vercel.app';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try { return JSON.parse(req.body); } catch { return {}; }
  }
  return {};
}

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ success: false, message: 'Method not allowed.' });
  }

  const body = readBody(req);
  const name = String(body.name || '').trim().slice(0, 100);
  const email = String(body.email || '').trim().slice(0, 254);
  const message = String(body.message || '').trim().slice(0, 2000);

  // Honeypot: bots fill hidden fields. Pretend success.
  if (body.botcheck) return res.status(200).json({ success: true });

  if (name.length < 2 || !EMAIL_RE.test(email) || message.length < 10) {
    return res.status(400).json({ success: false, message: 'Please fill in your name, a valid email and a message of at least 10 characters.' });
  }

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Origin: ACTIVATED_ORIGIN,
        Referer: `${ACTIVATED_ORIGIN}/`,
      },
      body: JSON.stringify({
        name,
        email,
        message,
        _subject: `Portfolio Contact from ${name}`,
        _replyto: email,
        _template: 'table',
        _captcha: 'false',
      }),
    });
    const raw = await response.text();
    let data = {};
    try { data = JSON.parse(raw); } catch {}
    if (!response.ok || String(data.success) !== 'true') {
      console.error('FormSubmit error', response.status, raw.slice(0, 300));
      return res.status(502).json({ success: false, message: data.message || 'Unable to send your message. Please try again.', debug: `${response.status} ${raw.slice(0, 200)}` });
    }
    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(502).json({ success: false, message: 'Unable to reach the mail service. Please try again.' });
  }
};
