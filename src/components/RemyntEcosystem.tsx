import { professionalApplications } from '../content/remynt';

export function RemyntEcosystem() {
  return (
    <figure className="remynt-ecosystem">
      <div className="ecosystem-header">
        <span className="eyebrow">Application ecosystem</span>
        <span>Conceptual overview</span>
      </div>
      <div className="ecosystem-applications">
        {professionalApplications.map((app) => (
          <article key={app.id} id={app.id}>
            <p className="ecosystem-audience">{app.audience}</p>
            <h3>{app.name}</h3>
            <p>{app.description}</p>
            <details className="application-contribution">
              <summary>
                My contributions<span className="sr-only"> to {app.name}</span>
              </summary>
              <p>{app.contribution}</p>
            </details>
          </article>
        ))}
      </div>
      <div className="ecosystem-foundations">
        <div>
          <p className="eyebrow">Shared backend · CoreApi</p>
          <h3>The work behind the workflows.</h3>
          <p>
            Business logic, persistence, scheduled jobs, event handling and
            third-party integrations supporting the product ecosystem. I
            contributed across these areas; the backend was a team product.
          </p>
        </div>
        <ul
          className="tags"
          aria-label="Selected technologies used in this work"
        >
          <li>React</li>
          <li>TypeScript</li>
          <li>Fastify</li>
          <li>MikroORM</li>
          <li>PostgreSQL</li>
        </ul>
      </div>
      <figcaption>
        Application responsibilities, not a deployment or network diagram.
        Marketing uses Contentful; the applications do not all share identical
        authentication or infrastructure. The separate investor demo is
        described below.
      </figcaption>
    </figure>
  );
}
