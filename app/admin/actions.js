'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { isLoggedIn, logIn, logOut } from '../../lib/auth';
import { deleteMessage } from '../../lib/store';

export async function login(formData) {
  const ok = await logIn(String(formData.get('username') || ''), String(formData.get('password') || ''));
  // Slows down password guessing.
  if (!ok) await new Promise(done => setTimeout(done, 1500));
  redirect(ok ? '/admin' : '/admin?error=1');
}

export async function logout() {
  await logOut();
  redirect('/admin');
}

export async function remove(formData) {
  // Actions can be called directly, so check the login here too.
  if (!(await isLoggedIn())) redirect('/admin');
  await deleteMessage(String(formData.get('id')));
  revalidatePath('/admin');
}
