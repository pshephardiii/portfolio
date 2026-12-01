import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { profile } from '../content/portfolio';

const titles: Record<string, string> = {
  '/': 'Paul Shephard — Software Engineer',
  '/work/logiclab': 'LogicLab — Paul Shephard',
  '/work/remynt': 'Remynt — Paul Shephard',
  '/about': 'About — Paul Shephard',
};

export function Layout() {
  const { pathname, hash } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    document.title = titles[pathname] ?? 'Page not found — Paul Shephard';
    const changedPage = previousPath.current !== pathname;
    previousPath.current = pathname;

    // A fragment can arrive with the initial URL, before React renders its target.
    // Keep native section links usable without stealing focus on an ordinary load.
    if (hash) {
      let id: string;

      try {
        id = decodeURIComponent(hash.slice(1));
      } catch {
        return;
      }

      const target = document.getElementById(id);

      if (target) {
        target.scrollIntoView({ behavior: 'instant', block: 'start' });

        if (!target.hasAttribute('tabindex')) {
          target.tabIndex = -1;
          target.addEventListener(
            'blur',
            () => target.removeAttribute('tabindex'),
            { once: true },
          );
        }

        target.focus({ preventScroll: true });
      }

      return;
    }

    if (changedPage) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      document
        .querySelector<HTMLElement>('main')
        ?.focus({ preventScroll: true });
    }
  }, [pathname, hash]);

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
          <a href={profile.linkedIn} target="_blank" rel="noopener noreferrer">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </footer>
    </>
  );
}
