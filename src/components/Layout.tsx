import { useEffect } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { profile } from '../content/portfolio';

const titles: Record<string, string> = {
  '/': 'Paul Shephard — Software Engineer',
  '/work/logiclab': 'LogicLab — Paul Shephard',
  '/work/remynt': 'Remynt — Paul Shephard',
  '/about': 'About — Paul Shephard',
};

export function Layout() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? 'Page not found — Paul Shephard';
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Client-side navigation should announce the new page to keyboard/screen-reader users.
    document.querySelector<HTMLElement>('main')?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header shell">
        <Link className="wordmark" to="/" aria-label="Paul Shephard, home">
          Paul Shephard
          <span className="wordmark-dot" aria-hidden="true">
            .
          </span>
        </Link>
        <nav aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/work/logiclab">LogicLab</NavLink>
          <NavLink to="/work/remynt">Remynt</NavLink>
          <NavLink to="/about">About</NavLink>
        </nav>
      </header>
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="site-footer shell">
        <div>
          <Link className="footer-name" to="/">
            {profile.name}
          </Link>
          <p>{profile.role}</p>
        </div>
        <div className="footer-links">
          <Link to="/about">About & contact</Link>
          <a href={`mailto:${profile.email}`}>Email</a>
          <a href={profile.linkedIn}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
        </div>
      </footer>
    </>
  );
}
