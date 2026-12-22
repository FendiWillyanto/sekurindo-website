// Vercel Node.js Function: POST /api/contact
// Configure RESEND_API_KEY and RESEND_FROM_EMAIL in Vercel Environment Variables.
const destination = 'marketing@sekurindo.co.id';

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(JSON.stringify(body));
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return send(res, 405, { ok: false, error: 'Metode tidak didukung.' });
  }

  const origin = req.headers.origin;
  const host = req.headers.host;
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) return send(res, 403, { ok: false, error: 'Asal permintaan tidak valid.' });
    } catch {
      return send(res, 403, { ok: false, error: 'Asal permintaan tidak valid.' });
    }
  }

  const data = req.body && typeof req.body === 'object' ? req.body : null;
  if (!data || Array.isArray(data)) return send(res, 400, { ok: false, error: 'Data formulir tidak valid.' });
  if (data.website) return send(res, 400, { ok: false, error: 'Pengiriman tidak valid.' });

  // AUD-12: Persetujuan Privacy Policy wajib diverifikasi backend.
  if (data.privacy_consent !== 'yes') {
    return send(res, 400, {
      ok: false,
      error: 'Silakan setujui Kebijakan Privasi sebelum mengirim pesan.'
    });
  }

  const limits = { name: 120, email: 254, phone: 50, subject: 150, service: 100, city: 100, message: 5000 };
  const values = {};
  for (const [field, max] of Object.entries(limits)) {
    const value = data[field] ?? '';
    if (typeof value !== 'string' || value.trim().length > max) {
      return send(res, 400, { ok: false, error: 'Mohon periksa isian formulir.' });
    }
    values[field] = value.trim();
  }

  const { name, email, phone, subject, service, city, message } = values;
  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return send(res, 400, { ok: false, error: 'Nama, email valid, dan pesan wajib diisi.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return send(res, 503, { ok: false, error: 'Layanan formulir belum dikonfigurasi. Silakan hubungi marketing@sekurindo.co.id.' });
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from,
        to: [destination],
        reply_to: email,
        subject: `[Sekurindo Website] ${(subject || service || 'Permintaan informasi').replace(/[\r\n]+/g, ' ')}`,
        text: [
          'Permintaan baru dari website Sekurindo',
          `Nama: ${name}`,
          `Email: ${email}`,
          `Telepon: ${phone || '-'}`,
          `Layanan: ${service || '-'}`,
          `Kota/Lokasi: ${city || '-'}`,
          `Subjek: ${subject || '-'}`,
          '',
          'Pesan:',
          message
        ].join('\n')
      }),
      signal: AbortSignal.timeout(12000)
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result?.id) {
      console.error('Sekurindo email provider failure:', response.status, result?.name || 'unknown');
      return send(res, 502, { ok: false, error: 'Pesan belum dapat dikirim. Silakan coba lagi.' });
    }
    return send(res, 200, { ok: true });
  } catch (error) {
    console.error('Sekurindo contact delivery error:', error?.name || 'unknown');
    return send(res, 502, { ok: false, error: 'Terjadi gangguan pengiriman. Silakan coba lagi.' });
  }
}
