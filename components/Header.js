'use client';
import { useEffect, useState } from 'react';
import Icon from './Icon';

const links = ['About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleTheme = () => {
    const light = document.documentElement.classList.toggle('light');
    localStorage.setItem('theme', light ? 'light' : 'dark');
  };

  // While the drawer is open: lock page scroll, close on Escape or on widening to desktop.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia('(min-width: 901px)');
    const close = () => setOpen(false);
    const onKey = e => { if (e.key === 'Escape') close(); };
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a className="brand" href="#top">&lt;<span className="grad">FKR</span>/&gt;</a>
        <div className={open ? 'backdrop open' : 'backdrop'} onClick={() => setOpen(false)} />
        <nav id="menu" className={open ? 'open' : ''}>
          <button className="icon-btn drawer-close" aria-label="Close menu" onClick={() => setOpen(false)}><Icon name="close" /></button>
          {links.map(name => <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setOpen(false)}>{name}</a>)}
        </nav>
        <div className="nav-actions">
          <button id="theme" className="icon-btn" aria-label="Switch light or dark theme" onClick={toggleTheme}><Icon name="theme" /></button>
          <a className="btn primary small" href="#contact">Hire Me</a>
          <button id="menu-btn" className="icon-btn" aria-label="Menu" aria-controls="menu" aria-expanded={open} onClick={() => setOpen(true)}><Icon name="menu" size={24} /></button>
        </div>
      </div>
    </header>
  );
}
