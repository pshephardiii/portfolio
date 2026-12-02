import { Link } from 'react-router-dom';
import {
  education,
  engineeringFocus,
  experience,
  targetRoles,
} from '../content/about';
import { profile } from '../content/portfolio';

export function AboutPage() {
  return (
    <div className="shell case-page about-page">
      <header className="page-intro">
        <p className="eyebrow">About & contact</p>
        <h1>Hi, I’m Paul.</h1>
        <p className="page-deck">
          Software engineering,
          <br />
          across the stack.
        </p>
        <p className="intro-description">
          I’m a full-stack software engineer working with React, TypeScript,
          Node.js and PostgreSQL. At Remynt, I build product features, backend
          workflows and integrations. I also created LogicLab, drawing on my
          earlier work teaching formal logic.
        </p>
        <div className="about-actions">
          <a
            className="button button-primary"
            href={profile.resumePath}
            download="Paul-Shephard-Resume.pdf"
          >
            Download résumé (PDF)
          </a>
          <a
            className="text-link"
            href={profile.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
      </header>

      <section className="about-overview" aria-labelledby="approach-title">
        <div className="about-story">
          <p className="eyebrow">How I work</p>
          <h2 id="approach-title">
            Work through the problem.
            <br />
            Make the decisions clear.
          </h2>
          <p>
            At Remynt, a feature often starts with a business need rather than a
            detailed specification. I work out what it should do, how it fits
            the existing system and what needs to happen across the interface,
            API and data model.
          </p>
          <p>
            Before software engineering, I earned a PhD in philosophy and taught
            logic and ethics at Indiana University. Working through an argument
            meant making its assumptions clear and checking what followed from
            them. I use a similar approach with application rules: who should
            have access, what a licensing change should trigger and which
            decisions need an audit trail.
          </p>
          <p>
            Teaching also meant explaining complicated ideas to people who
            hadn’t encountered them before. That experience helps when I need to
            explain a technical decision to a teammate or work through a
            requirement with someone outside engineering.
          </p>
          <p>
            LogicLab gave me a way to bring those interests together. I wanted
            students to have somewhere to practice the reasoning themselves,
            with feedback on their work and tools for instructors to build on.
          </p>
          <Link className="text-link" to="/work/logiclab">
            Explore LogicLab
          </Link>
        </div>
        <aside className="contact-card" aria-labelledby="contact-title">
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-title">Let’s talk engineering.</h2>
          <p>
            I’m interested in full-stack and product engineering roles,
            including opportunities to build on my fintech experience.
          </p>
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ul className="contact-profiles">
            <li>
              <a
                href={profile.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
          <p className="contact-location">Remote</p>
        </aside>
      </section>

      <section className="about-focus" aria-labelledby="focus-title">
        <div className="section-heading">
          <h2 id="focus-title">Where I contribute</h2>
          <span>From interaction to implementation</span>
        </div>
        <div className="about-focus-grid">
          {engineeringFocus.map((focus) => (
            <article key={focus.title}>
              <h3>{focus.title}</h3>
              <p>{focus.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section
        className="experience-section"
        aria-labelledby="experience-title"
      >
        <div className="section-heading">
          <h2 id="experience-title">Experience</h2>
          <a
            className="text-link"
            href={profile.resumePath}
            download="Paul-Shephard-Resume.pdf"
          >
            Full résumé (PDF)
          </a>
        </div>
        <ol className="experience-list">
          {experience.map((item) => (
            <li key={item.organization}>
              <div className="experience-heading">
                <h3>{item.organization}</h3>
                <p>{item.period}</p>
              </div>
              <div>
                <p className="experience-role">{item.role}</p>
                <p className="experience-description">{item.description}</p>
                {item.link && (
                  <Link className="text-link" to={item.link.to}>
                    {item.link.label}
                  </Link>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="experience-section" aria-labelledby="education-title">
        <div className="section-heading">
          <h2 id="education-title">Education</h2>
        </div>
        <ul className="experience-list">
          {education.map((item) => (
            <li key={item.institution}>
              <div className="experience-heading">
                <h3>{item.institution}</h3>
                <p>{item.date}</p>
              </div>
              <div>
                <p className="experience-role">{item.degree}</p>
                {item.description && (
                  <p className="experience-description">{item.description}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="about-contact" aria-labelledby="opportunities-title">
        <div>
          <p className="eyebrow">Opportunities</p>
          <h2 id="opportunities-title">Have a role in mind?</h2>
          <ul className="role-list" aria-label="Roles of interest">
            {targetRoles.map((role) => (
              <li key={role}>{role}</li>
            ))}
          </ul>
        </div>
        <a className="button button-primary" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
      </section>
    </div>
  );
}
