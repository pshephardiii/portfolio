import type { RemyntEngineeringProject } from '../content/remynt';

export function RemyntProject({
  project,
}: {
  project: RemyntEngineeringProject;
}) {
  return (
    <article
      id={project.id}
      className="remynt-project"
      aria-labelledby={`${project.id}-title`}
    >
      <header>
        <p className="eyebrow">{project.category}</p>
        <h3 id={`${project.id}-title`}>{project.title}</h3>
      </header>
      <div className="remynt-project-body">
        <dl>
          <div>
            <dt>The need</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>What I built</dt>
            <dd>{project.contribution}</dd>
          </div>
        </dl>
        <p className="project-significance">{project.significance}</p>
        <details className="technical-details">
          <summary>
            <span>
              Implementation details
              <span className="sr-only"> for {project.title}</span>
            </span>
            <span aria-hidden="true" className="details-mark" />
          </summary>
          <div>
            {project.technicalNotes.map((note) => (
              <p key={note}>{note}</p>
            ))}
          </div>
        </details>
      </div>
    </article>
  );
}
