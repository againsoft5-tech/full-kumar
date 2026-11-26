import { isConfigured, isLoggedIn } from '../../lib/auth';
import { listMessages } from '../../lib/store';
import { login, logout, remove } from './actions';

export const metadata = { title: 'Admin | Messages', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const when = iso => new Date(iso).toLocaleString('en-GB', { timeZone: 'Asia/Dhaka', dateStyle: 'medium', timeStyle: 'short' });

export default async function Admin({ searchParams }) {
  if (!(await isLoggedIn())) {
    const { error } = await searchParams;
    return (
      <main className="wrap admin narrow">
        <h2>Admin Login</h2>
        {!isConfigured() ? <p className="muted">ADMIN_PASSWORD is not set.</p> : (
          <form className="card" action={login}>
            <label>Username<input name="username" required autoComplete="username" /></label>
            <label>Password<input name="password" type="password" required autoComplete="current-password" /></label>
            {error && <p className="company">Wrong username or password.</p>}
            <button className="btn primary" type="submit">Log in</button>
          </form>
        )}
      </main>
    );
  }

  let result;
  try {
    result = await listMessages();
  } catch (error) {
    console.error(error);
  }

  return (
    <main className="wrap admin">
      <div className="admin-head">
        <h2>Messages{result ? ` (${result.total})` : ''}</h2>
        <form action={logout}><button className="btn small">Log out</button></form>
      </div>
      {!result && <p className="company">Messages could not be loaded. Check GITHUB_REPO and GITHUB_TOKEN.</p>}
      {result?.total === 0 && <p className="muted">No messages yet.</p>}
      {result && result.total > result.messages.length && <p className="muted">Showing the newest {result.messages.length}.</p>}
      {result?.messages.map(m => (
        <article className="card message" key={m.id}>
          <p className="muted tiny">{when(m.date)}</p>
          <h3>{m.subject}</h3>
          <p>{m.name} · <a className="company" href={`mailto:${m.email}`}>{m.email}</a>{m.phone && <> · <a className="company" href={`tel:${m.phone.replace(/[^+0-9]/g, '')}`}>{m.phone}</a></>}</p>
          <p className="text">{m.message}</p>
          <form action={remove}>
            <input type="hidden" name="id" value={m.id} />
            <button className="btn small">Delete</button>
          </form>
        </article>
      ))}
    </main>
  );
}
