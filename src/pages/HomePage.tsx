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
          Building web applications,
          <br />
          <span>from interface to backend.</span>
        </h1>
        <div className="hero-bottom">
          <p>
            I’m a full-stack software engineer with a PhD in philosophy and a
            background teaching formal logic. My work spans fintech applications
            and LogicLab, a learning platform built from that classroom
            experience.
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
              I built LogicLab out of my experience teaching formal logic.
              Students practice with truth tables, proofs and truth trees;
              instructors create problems, assign work and review their answers.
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
              Full-stack engineering <br />
              for an early-stage fintech.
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
          Before software,
          <br />I taught logic.
        </h2>
        <p className="closing-description">
          I earned a PhD in philosophy and taught formal logic and ethics at
          Indiana University. That work meant examining assumptions, working
          through complicated arguments and finding ways to explain them
          clearly. Those habits are still useful when I’m building software.
        </p>
        <Link className="text-link" to="/about">
          A little about me
        </Link>
      </section>
    </div>
  );
}
