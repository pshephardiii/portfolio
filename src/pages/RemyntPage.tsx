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
          Building fintech software,
          <br />
          across the stack.
        </p>
        <p className="intro-description">
          Remynt is an early-stage fintech focused on credit building and debt
          repayment. As a full-stack engineer, I’ve worked across its partner,
          customer and administrative applications, along with the shared API.
        </p>
        <p className="intro-description">
          My work includes a partner portal redesign, payment integrations,
          licensing and permission rules, and QA tools that make release
          scenarios easier to reproduce.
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
            These applications serve different parts of the business. Open “My
            contributions” to see some of the features I worked on in each one.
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
            A separate app
            <br />
            for investor demos.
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
            I reused the customer app’s React components and kept backend calls
            only where third-party embedded components needed them. This gave
            demonstrations a dedicated environment without taking over the
            sandbox engineers used for testing.
          </p>
        </div>
      </section>

      <section className="remynt-ownership" aria-labelledby="ownership-title">
        <p className="eyebrow">Working in a small team</p>
        <h2 id="ownership-title">
          Working out what to build,
          <br />
          then seeing it through.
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
