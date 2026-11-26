// Admin login: ADMIN_USERNAME and ADMIN_PASSWORD, remembered in a signed cookie.
import { cookies } from 'next/headers';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

const COOKIE = 'admin_session';
const MAX_AGE = 60 * 60 * 24 * 7;

const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
const sign = value => createHmac('sha256', process.env.ADMIN_PASSWORD).update(value).digest('hex');

export const isConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

export async function isLoggedIn() {
  if (!isConfigured()) return false;
  const [expires, signature] = ((await cookies()).get(COOKIE)?.value || '').split('.');
  return Boolean(signature) && Number(expires) > Date.now() && same(signature, sign(expires));
}

export async function logIn(username, password) {
  if (!isConfigured()) return false;
  const userOk = same(username, process.env.ADMIN_USERNAME || 'admin');
  const passOk = same(password, process.env.ADMIN_PASSWORD);
  if (!userOk || !passOk) return false;
  const expires = String(Date.now() + MAX_AGE * 1000);
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true, sameSite: 'strict', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: MAX_AGE,
  });
  return true;
}

export async function logOut() {
  (await cookies()).delete(COOKIE);
}
