import { Link } from 'react-router-dom';
import { ProductGallery } from '../components/ProductGallery';
import {
  architectureParts,
  engineeringDecisions,
  instructorCapabilities,
  learningDecisions,
  logicLabScreenshots,
} from '../content/logiclab';
import { profile } from '../content/portfolio';

export function LogicLabPage() {
  return (
    <div className="shell case-page logiclab-case">
      <header className="page-intro">
        <Link className="case-back" to="/">
          Selected work
        </Link>
        <p className="eyebrow">Independent project · Logic education</p>
        <h1>LogicLab</h1>
        <p className="page-deck">
          From abstract reasoning
          <br />
          to hands-on practice.
        </p>
        <p className="intro-description">
          A learning platform for propositional logic. Students build truth
          tables, construct proofs and explore truth trees; instructors create
          problems, assign work and review the reasoning behind the answers.
        </p>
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
          <a
            className="text-link"
            href={profile.logicLabSource}
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore the source
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </header>

      <dl className="project-facts">
        <div>
          <dt>My scope</dt>
          <dd>Product, interface & full-stack development</dd>
        </div>
        <div>
          <dt>Core stack</dt>
          <dd>TypeScript, React, Node.js, PostgreSQL</dd>
        </div>
        <div>
          <dt>Release focus</dt>
          <dd>Anonymous practice sandbox</dd>
        </div>
      </dl>

      <section className="product-section" aria-labelledby="product-title">
        <div className="case-section-intro">
          <p className="eyebrow">Inside the product</p>
          <h2 id="product-title">Three ways to work through an idea.</h2>
          <p>
            Different representations, with the reasoning kept visible. These
            are real screenshots from LogicLab’s local practice build.
          </p>
        </div>
        <ProductGallery screenshots={logicLabScreenshots} />
      </section>

      <section className="case-narrative" aria-labelledby="problem-title">
        <div>
          <p className="eyebrow">The problem</p>
          <h2 id="problem-title">
            The answer is only
            <br />
            part of the learning.
          </h2>
        </div>
        <div className="narrative-copy">
          <p>
            Having taught logic, I wanted a way for students to work through the
            structure of an argument, rather than simply generate its answer.
          </p>
          <p>
            A truth table needs intermediate steps. A proof needs assumptions,
            citations and valid inference rules. A truth tree needs more than
            branching formulas: the student must also interpret what the
            resulting paths mean.
          </p>
          <p>
            That makes the interface part of the teaching. It has to make the
            structure visible without doing the reasoning for the student.
          </p>
        </div>
      </section>

      <section className="learning-section" aria-labelledby="learning-title">
        <div className="section-heading">
          <h2 id="learning-title">Designing for the learner</h2>
          <span>Interaction decisions</span>
        </div>
        <div className="decision-grid">
          {learningDecisions.map((decision) => (
            <article key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="architecture-section"
        aria-labelledby="architecture-title"
      >
        <div className="case-section-intro">
          <p className="eyebrow">Under the interface</p>
          <h2 id="architecture-title">
            Shared logic.
            <br />
            Clear responsibilities.
          </h2>
          <p>
            A TypeScript monorepo keeps the product’s interfaces, application
            policies, reasoning and storage connected through explicit
            boundaries.
          </p>
        </div>
        <ul className="architecture-grid">
          {architectureParts.map((part) => (
            <li key={part.title}>
              <p className="architecture-technology">{part.technology}</p>
              <h3>{part.title}</h3>
              <p>{part.detail}</p>
            </li>
          ))}
        </ul>
        <p className="architecture-footnote">
          The browser and API reuse the logic engine and contracts.
          Assigned-work checks use the server’s pinned problem definition; the
          client does not supply its own grading rules.
        </p>
      </section>

      <section
        className="engineering-section"
        aria-labelledby="engineering-title"
      >
        <div className="section-heading">
          <h2 id="engineering-title">Decisions that shape the system</h2>
          <span>Engineering choices</span>
        </div>
        <div className="engineering-decisions">
          {engineeringDecisions.map((decision) => (
            <article key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="workflow-section" aria-labelledby="workflow-title">
        <div>
          <p className="eyebrow">Beyond independent practice</p>
          <h2 id="workflow-title">
            Built for teaching,
            <br />
            as well as learning.
          </h2>
          <p>
            The broader application includes instructor and student workflows.
            They remain outside the initial public practice sandbox while their
            interfaces are refined.
          </p>
        </div>
        <ul>
          {instructorCapabilities.map((capability) => (
            <li key={capability}>{capability}</li>
          ))}
        </ul>
      </section>

      <section
        className="case-narrative verification-section"
        aria-labelledby="verification-title"
      >
        <div>
          <p className="eyebrow">Verification & tradeoffs</p>
          <h2 id="verification-title">
            Correctness needs
            <br />
            more than a happy path.
          </h2>
        </div>
        <div className="narrative-copy">
          <p>
            The project includes engine tests, HTTP and React behavior tests,
            and PostgreSQL integration checks for persistence and concurrency.
            Focused local browser checks cover the visual workflows.
          </p>
          <p>
            The checker verifies a submitted route through a proof; it does not
            search for a solution or require students to reproduce the
            instructor’s reference. Graded proofs that are not fully verified
            are flagged for instructor review rather than assigned guessed
            partial credit.
          </p>
          <p>
            Independent practice stays in the current page session. Assigned
            work uses explicit saves. The initial sandbox deliberately exposes
            practice without bringing account, classroom or database services
            into that public deployment.
          </p>
          <a
            className="text-link"
            href={`${profile.logicLabSource}/blob/main/docs/architecture/overview.md`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Read the architecture notes
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </section>

      <section className="case-explore" aria-labelledby="explore-title">
        <div>
          <p className="eyebrow">Explore further</p>
          <h2 id="explore-title">Take a closer look.</h2>
          <p>
            Try the live practice sandbox without an account. Sample problems
            and step-by-step walkthroughs offer a starting point—even if logic
            is new to you.
          </p>
        </div>
        <a
          className="button button-primary"
          href={profile.logicLabUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open the live sandbox
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </section>
      <nav className="case-next" aria-label="More work">
        <span>Professional work</span>
        <Link className="text-link" to="/work/remynt">
          Explore Remynt
        </Link>
      </nav>
    </div>
  );
}
