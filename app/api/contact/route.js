import { saveMessage } from '../../../lib/store';

const limits = { name: 100, email: 200, phone: 20, subject: 200, message: 5000 };
const reject = error => Response.json({ error }, { status: 400 });

export async function POST(request) {
  const input = await request.json().catch(() => null);
  if (!input) return reject('Invalid request.');

  // "website" is hidden from people; only bots fill it. Pretend it worked.
  if (input.website) return Response.json({ ok: true });

  const data = {};
  for (const [field, max] of Object.entries(limits)) {
    const value = typeof input[field] === 'string' ? input[field].trim() : '';
    if (!value || value.length > max) return reject(`Please check the ${field} field.`);
    data[field] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return reject('Please check the email field.');
  const digits = data.phone.replace(/\D/g, '').length;
  if (!/^\+?[0-9 ()-]+$/.test(data.phone) || digits < 7 || digits > 15) return reject('Please check the phone field.');

  try {
    await saveMessage(data);
  } catch (error) {
    console.error(error);
    return Response.json({ error: 'The message could not be sent. Please email me instead.' }, { status: 500 });
  }
  return Response.json({ ok: true });
}
