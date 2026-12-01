import { Link } from 'react-router-dom';
import { LogicPreview } from '../components/LogicPreview';
import { profile } from '../content/portfolio';
import { professionalApplications } from '../content/remynt';

export function HomePage() {
  return (
    <div className="shell">
      <section className="hero" aria-labelledby="intro-title">
        <p className="eyebrow">Paul Shephard · Software Engineer</p>
        <h1 id="intro-title">
          Thoughtful software.
          <br />
          <span>From idea to interaction.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            Work spanning a logic learning platform and professional
            applications across the Remynt ecosystem.
          </p>
          <a className="text-link" href="#selected-work">
            Explore the work
          </a>
        </div>
      </section>
      <section
        id="selected-work"
        className="work-section"
        aria-labelledby="work-title"
      >
        <div className="section-heading">
          <h2 id="work-title">Selected work</h2>
          <span>Independent & professional</span>
        </div>
        <article className="featured-project">
          <div className="project-copy">
            <p className="eyebrow">Featured project · Independent work</p>
            <h3>LogicLab</h3>
            <p className="project-deck">
              A place to put <br />
              logic into practice.
            </p>
            <p className="project-description">
              An interactive platform for truth tables, logical derivations and
              truth trees. Built around the details that make learning—and
              teaching—logic work.
            </p>
            <ul className="tags" aria-label="Project technologies">
              <li>TypeScript</li>
              <li>React</li>
              <li>Node.js</li>
              <li>PostgreSQL</li>
            </ul>
            <div className="project-links">
              <a
                className="button button-primary"
                href={profile.logicLabUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Try LogicLab
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <Link className="text-link" to="/work/logiclab">
                Read the case study
              </Link>
            </div>
          </div>
          <LogicPreview />
        </article>
        <article className="professional-project">
          <div className="professional-intro">
            <p className="eyebrow">Professional work</p>
            <h3>Remynt</h3>
            <p>
              A connected product. <br />
              Work across the stack.
            </p>
            <Link className="text-link" to="/work/remynt">
              Explore professional work
            </Link>
          </div>
          <ul className="application-list">
            {professionalApplications.map((app) => (
              <li key={app.name}>
                <span>{app.name}</span>
                <span>{app.audience}</span>
              </li>
            ))}
          </ul>
        </article>
      </section>
      <section className="closing-note">
        <p className="eyebrow">Behind the work</p>
        <h2>
          Good software starts
          <br />
          with understanding the problem.
        </h2>
        <Link className="text-link" to="/about">
          A little about me
        </Link>
      </section>
    </div>
  );
}
