import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="shell page-intro">
      <p className="eyebrow">Page not found</p>
      <h1>A wrong turn.</h1>
      <p className="intro-description">There isn’t a page at this address.</p>
      <Link className="button button-primary" to="/">
        Back to home
      </Link>
    </div>
  );
}
