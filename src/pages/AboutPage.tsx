import { Link } from 'react-router-dom';
import { profile } from '../content/portfolio';

export function AboutPage() {
  return (
    <div className="shell case-page">
      <header className="page-intro">
        <p className="eyebrow">Behind the work</p>
        <h1>Hi, I’m Paul.</h1>
        <p className="page-deck">
          Software engineering,
          <br />
          with a teacher’s perspective.
        </p>
        <p className="intro-description">
          I’m a software engineer with experience teaching logic. LogicLab
          brings those interests together: turning formal reasoning into
          something people can learn through practice.
        </p>
      </header>
      <section className="about-grid">
        <div>
          <h2>What I’m working on</h2>
          <p>
            This portfolio brings together my independent work on LogicLab and
            professional contributions across the Remynt product ecosystem.
          </p>
          <Link className="text-link" to="/work/logiclab">
            Explore LogicLab
          </Link>
        </div>
        <div>
          <h2>Find me online</h2>
          <p>
            Explore the public code behind LogicLab and my other repositories.
          </p>
          <a className="text-link" href={profile.github}>
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
