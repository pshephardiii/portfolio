import { professionalApplications } from '../content/remynt';

export function RemyntEcosystem() {
  return (
    <figure className="remynt-ecosystem">
      <div className="ecosystem-header">
        <span className="eyebrow">Remynt applications</span>
        <span>Product overview</span>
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
          <h3>A shared API supporting the applications.</h3>
          <p>
            I worked on business rules, data models, scheduled jobs and
            integrations in the shared backend, alongside the rest of the
            engineering team.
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
    </figure>
  );
}
