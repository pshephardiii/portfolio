import { LogicPreview } from '../components/LogicPreview';
import { logicLabCapabilities, profile } from '../content/portfolio';

export function LogicLabPage() {
  return (
    <div className="shell case-page">
      <header className="page-intro">
        <p className="eyebrow">Independent project</p>
        <h1>LogicLab</h1>
        <p className="page-deck">
          Making formal logic something
          <br />
          you can work through.
        </p>
        <p className="intro-description">
          An interactive learning platform with truth tables, logical
          derivations and semantic tableaux, alongside instructor authoring and
          assignment workflows.
        </p>
        <a className="button button-primary" href={profile.logicLabSource}>
          View source on GitHub
        </a>
      </header>
      <section className="case-overview" aria-labelledby="experience-title">
        <div>
          <p className="eyebrow">The experience</p>
          <h2 id="experience-title">
            Abstract ideas.
            <br />
            Concrete interactions.
          </h2>
          <p>
            Construct a formula, build a proof or expand a truth tree. The
            practice experience brings the underlying logic into an interface
            you can explore.
          </p>
          <p>The public practice sandbox is being prepared for deployment.</p>
        </div>
        <LogicPreview />
      </section>
      <section className="capability-section" aria-labelledby="practice-title">
        <div className="section-heading">
          <h2 id="practice-title">Ways to practice</h2>
        </div>
        <div className="capability-grid">
          {logicLabCapabilities.map((item) => (
            <article key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="case-detail">
        <p className="eyebrow">Under the interface</p>
        <h2>One shared logic engine.</h2>
        <p>
          A TypeScript monorepo connects a React frontend, a Node.js API,
          PostgreSQL persistence and a shared deterministic logic engine.
          Formula parsing and proof checking support the learning workflows
          across the application.
        </p>
        <p>
          Instructor workflows include versioned problems, mixed assignments and
          independent controls for grade release and answer reveal.
        </p>
      </section>
    </div>
  );
}
