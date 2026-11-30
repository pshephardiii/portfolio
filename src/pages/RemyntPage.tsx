import { professionalApplications } from '../content/portfolio';

export function RemyntPage() {
  return (
    <div className="shell case-page">
      <header className="page-intro">
        <p className="eyebrow">Professional work</p>
        <h1>Remynt</h1>
        <p className="page-deck">
          Different audiences.
          <br />A connected product.
        </p>
        <p className="intro-description">
          Professional work across a marketing website, customer application,
          admin portal and partner portal within the Remynt monorepo.
        </p>
      </header>
      <section className="professional-scope" aria-labelledby="scope-title">
        <div className="section-heading">
          <h2 id="scope-title">The application ecosystem</h2>
        </div>
        {professionalApplications.map((app) => (
          <article className="scope-row" key={app.name}>
            <div>
              <p className="eyebrow">{app.audience}</p>
              <h3>{app.name}</h3>
            </div>
            <p>{app.description}</p>
          </article>
        ))}
      </section>
      <aside className="editorial-note">
        <h2>Case studies in preparation</h2>
        <p>
          Detailed contributions and approved project material will be added
          here. The applications’ source repositories are private.
        </p>
      </aside>
    </div>
  );
}
