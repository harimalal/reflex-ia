// Cloudflare Pages Function — capture newsletter (formulaire #newsletter de src/pages/index.astro)
// Pousse l'email vers MailerLite (groupe "Newsletter Reflex IA"). Nécessite la variable
// d'environnement MAILERLITE_API_KEY côté Cloudflare Pages (jamais committée, voir .env.example).

const NEWSLETTER_GROUP_ID = '200621578828907987';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });
}

export async function onRequestPost({ request, env }) {
  let email = '';
  try {
    const body = await request.json();
    email = String(body?.email || '').trim().toLowerCase();
  } catch {
    return json({ ok: false, error: 'invalid_body' }, 400);
  }

  if (!EMAIL_RE.test(email)) {
    return json({ ok: false, error: 'invalid_email' }, 400);
  }

  const apiKey = env.MAILERLITE_API_KEY;
  if (!apiKey) {
    return json({ ok: false, error: 'server_misconfigured' }, 500);
  }

  const res = await fetch('https://connect.mailerlite.com/api/subscribers', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ email, groups: [NEWSLETTER_GROUP_ID] }),
  });

  if (!res.ok) {
    return json({ ok: false, error: 'mailerlite_error' }, 502);
  }

  return json({ ok: true });
}
