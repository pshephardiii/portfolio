import { Link } from 'react-router-dom';
import { RemyntEcosystem } from '../components/RemyntEcosystem';
import { RemyntProject } from '../components/RemyntProject';
import {
  remyntFeaturedProjects,
  remyntSupportingWork,
  remyntWebsite,
} from '../content/remynt';

export function RemyntPage() {
  return (
    <div className="shell case-page remynt-case">
      <header className="page-intro">
        <Link className="case-back" to="/">
          Selected work
        </Link>
        <p className="eyebrow">Professional work · Fintech</p>
        <h1>Remynt</h1>
        <p className="page-deck">
          Across the interface,
          <br />
          through to the business logic.
        </p>
        <p className="intro-description">
          As a full-stack software engineer at Remynt, an early-stage fintech
          focused on credit building and debt repayment, I worked across
          partner, customer and administrative experiences—and the backend
          connecting them.
        </p>
        <p className="intro-description">
          My work ranged from independently designed product improvements to
          reusable QA tooling and auditable operational workflows.
        </p>
        <a
          className="text-link"
          href={remyntWebsite}
          target="_blank"
          rel="noopener noreferrer"
        >
          Visit Remynt’s public website
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </header>

      <dl className="project-facts">
        <div>
          <dt>Role</dt>
          <dd>Full-stack software engineer</dd>
        </div>
        <div>
          <dt>Context</dt>
          <dd>Small team · Early-stage fintech</dd>
        </div>
        <div>
          <dt>Scope</dt>
          <dd>Product interfaces, API & integrations</dd>
        </div>
      </dl>
      <nav className="case-contents" aria-label="On this page">
        <a href="#selected-projects">Selected projects</a>
        <a href="#application-ecosystem">Applications</a>
        <a href="#supporting-work">Supporting work</a>
        <a href="#investor-demo">Investor demo</a>
      </nav>

      <section id="selected-projects" aria-labelledby="remynt-projects-title">
        <div className="case-section-intro">
          <p className="eyebrow">Selected engineering work</p>
          <h2 id="remynt-projects-title">
            From a product need
            <br />
            to a working system.
          </h2>
          <p>
            Three examples of taking ownership across the interface, data model
            and application behavior.
          </p>
        </div>
        <div>
          {remyntFeaturedProjects.map((project) => (
            <RemyntProject key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section
        id="application-ecosystem"
        className="remynt-application-section"
        aria-labelledby="ecosystem-title"
      >
        <div className="case-section-intro">
          <p className="eyebrow">The broader context</p>
          <h2 id="ecosystem-title">
            Different audiences.
            <br />
            Connected engineering work.
          </h2>
          <p>
            The monorepo brought several product experiences together. These
            summaries distinguish the applications’ responsibilities from my own
            contributions.
          </p>
        </div>
        <RemyntEcosystem />
      </section>

      <section
        id="supporting-work"
        className="remynt-supporting-section"
        aria-labelledby="supporting-title"
      >
        <div className="section-heading">
          <h2 id="supporting-title">More work across the stack</h2>
          <span>Payments, data & operations</span>
        </div>
        <div className="supporting-work-grid">
          {remyntSupportingWork.map((work) => (
            <article key={work.title}>
              <h3>{work.title}</h3>
              <p>{work.summary}</p>
              <details className="technical-details">
                <summary>
                  <span>
                    Implementation details
                    <span className="sr-only"> for {work.title}</span>
                  </span>
                  <span aria-hidden="true" className="details-mark" />
                </summary>
                <div>
                  {work.details.map((detail) => (
                    <p key={detail}>{detail}</p>
                  ))}
                </div>
              </details>
            </article>
          ))}
        </div>
      </section>

      <section
        id="investor-demo"
        className="investor-demo"
        aria-labelledby="demo-title"
      >
        <div>
          <p className="eyebrow">
            Self-initiated · Dedicated demonstration app
          </p>
          <h2 id="demo-title">
            A demo with its
            <br />
            own responsibilities.
          </h2>
        </div>
        <div>
          <p>
            Recurring issues in the customer sandbox made investor
            demonstrations difficult to prepare. I proposed and independently
            implemented CustomerWebDemo as a separately deployed experience,
            preserving the original customer application for engineering
            testing.
          </p>
          <p>
            I reused shared frontend components and kept backend calls only
            where third-party embedded components required them. The rest of the
            demonstration bypasses backend functionality, keeping its purpose
            distinct from the engineering test environment.
          </p>
        </div>
      </section>

      <section className="remynt-ownership" aria-labelledby="ownership-title">
        <p className="eyebrow">Working in a small team</p>
        <h2 id="ownership-title">
          Taking ownership
          <br />
          without losing the wider context.
        </h2>
        <p>
          Some projects began with a business need; others, like QA automation,
          permissions and the dedicated demo, were improvements I identified
          myself. In each case, I worked through the implications for the people
          using the product, the data underneath it and the systems around it.
        </p>
      </section>
      <nav className="case-next" aria-label="More work">
        <span>Independent project</span>
        <Link className="text-link" to="/work/logiclab">
          Explore LogicLab
        </Link>
      </nav>
    </div>
  );
}
