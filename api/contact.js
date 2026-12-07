import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { name = '', email = '', service = 'AI Automation', message = '', _hp_trap = '' } = body;

    if (_hp_trap) {
      return res.status(200).json({ ok: true, delivered: true });
    }

    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanService = String(service).trim() || 'AI Automation';
    const cleanMessage = String(message).trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      return res.status(400).json({ ok: false, error: 'Missing required fields' });
    }

    const ownerPhone = (process.env.WHATSAPP_PHONE || '919080914927').replace(/\D/g, '');
    const ownerEmail = process.env.OWNER_EMAIL || 'duolism02@gmail.com';

    const textBody =
      `New Contact Enquiry - Duolism\n` +
      `Name: ${cleanName}\n` +
      `Email: ${cleanEmail}\n` +
      `Service: ${cleanService}\n` +
      `Message: ${cleanMessage}`;

    const tasks = [];
    let whatsappSent = false;
    let emailSent = false;

    // 1. Direct Gmail SMTP via App Password
    if (process.env.GMAIL_APP_PASSWORD) {
      const gmailUser = process.env.GMAIL_USER || ownerEmail;
      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailUser,
          pass: process.env.GMAIL_APP_PASSWORD.replace(/\s+/g, ''),
        },
      });
      tasks.push(
        transporter
          .sendMail({
            from: `"Duolism Website" <${gmailUser}>`,
            to: ownerEmail,
            replyTo: cleanEmail,
            subject: `New Duolism Message from ${cleanName} (${cleanService})`,
            text: textBody,
          })
          .then(() => { emailSent = true; })
          .catch((err) => console.error('Gmail SMTP error:', err))
      );
    }

    // 2. Resend Email API
    if (process.env.RESEND_API_KEY) {
      tasks.push(
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: process.env.RESEND_FROM || 'Duolism Contact <onboarding@resend.dev>',
            to: [ownerEmail],
            reply_to: cleanEmail,
            subject: `New Duolism Message from ${cleanName} (${cleanService})`,
            text: textBody,
          }),
        })
          .then((r) => { if (r.ok) emailSent = true; })
          .catch((err) => console.error('Resend error:', err))
      );
    }

    // 3. Web3Forms Email API
    if (process.env.WEB3FORMS_ACCESS_KEY) {
      tasks.push(
        fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: process.env.WEB3FORMS_ACCESS_KEY,
            subject: `New Duolism Message from ${cleanName} (${cleanService})`,
            from_name: cleanName,
            replyto: cleanEmail,
            name: cleanName,
            email: cleanEmail,
            service_area: cleanService,
            message: cleanMessage,
          }),
        })
          .then(async (r) => {
            const d = await r.json().catch(() => ({}));
            if (r.ok && d.success) emailSent = true;
          })
          .catch((err) => console.error('Web3Forms error:', err))
      );
    }

    // 4. CallMeBot WhatsApp API (free personal WhatsApp alerts)
    if (process.env.CALLMEBOT_API_KEY) {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${encodeURIComponent(ownerPhone)}&text=${encodeURIComponent(textBody)}&apikey=${encodeURIComponent(process.env.CALLMEBOT_API_KEY)}`;
      tasks.push(
        fetch(url)
          .then((r) => { if (r.ok) whatsappSent = true; })
          .catch((err) => console.error('CallMeBot error:', err))
      );
    }

    // 5. Meta WhatsApp Cloud API
    if (process.env.WHATSAPP_CLOUD_TOKEN && process.env.WHATSAPP_PHONE_ID) {
      const graphUrl = `https://graph.facebook.com/v20.0/${process.env.WHATSAPP_PHONE_ID}/messages`;
      tasks.push(
        fetch(graphUrl, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${process.env.WHATSAPP_CLOUD_TOKEN}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: ownerPhone,
            type: 'text',
            text: { body: textBody },
          }),
        })
          .then((r) => { if (r.ok) whatsappSent = true; })
          .catch((err) => console.error('WhatsApp Cloud API error:', err))
      );
    }

    // 6. Automation Webhook (n8n / Make / Zapier)
    if (process.env.WHATSAPP_WEBHOOK_URL) {
      tasks.push(
        fetch(process.env.WHATSAPP_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: cleanName,
            email: cleanEmail,
            service: cleanService,
            message: cleanMessage,
            ownerPhone,
            ownerEmail,
            timestamp: new Date().toISOString(),
          }),
        })
          .then((r) => { if (r.ok) whatsappSent = true; })
          .catch((err) => console.error('Webhook error:', err))
      );
    }

    await Promise.allSettled(tasks);

    return res.status(200).json({
      ok: true,
      delivered: whatsappSent || emailSent,
      whatsappSent,
      emailSent,
    });
  } catch (err) {
    console.error('Contact API error:', err);
    return res.status(500).json({ ok: false, delivered: false, error: 'Failed to process contact request' });
  }
}
