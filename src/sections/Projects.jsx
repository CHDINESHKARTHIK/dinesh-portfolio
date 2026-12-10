import './Projects.css';

const techStack = [
  'Python',
  'FastAPI',
  'PostgreSQL',
  'psutil',
  'JavaScript',
  'Chart.js',
  'Linux',
  'WSL2',
];

const implementedFeatures = [
  'Collects CPU, memory, and disk utilization metrics.',
  'Collects live network interface statistics and top process information.',
  'Exposes system metrics through REST APIs using FastAPI.',
  'Stores periodic CPU, memory, and disk snapshots in PostgreSQL.',
  'Displays live metrics and historical utilization through a dashboard.',
  'Includes resource health states: Healthy, Warning, Critical, and Unavailable.',
  'Uses a background scheduler to record metrics periodically.',
];

const futureImprovements = [
  'Remote and multi-node Linux host monitoring',
  'Automated alerting and notification workflows',
  'User authentication and access control',
  'Production deployment configuration',
];

function Projects() {
  return (
    <section
      className="projects section"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container">
        <div className="projects-header">
          <p className="section-label">FEATURED PROJECTS</p>
          <h2 className="section-title" id="projects-heading">
            Independent <span>Engineering Work.</span>
          </h2>
          <p className="section-description">
            Personal hands-on project focused on systems observability, backend
            APIs, relational storage, and practical troubleshooting.
          </p>
        </div>

        <article className="project-card">
          <div className="project-card-top">
            <div>
              <div className="project-badges">
                <span className="project-badge project-badge-personal">
                  Personal Project
                </span>
                <span className="project-badge project-badge-scope">
                  WSL2 Linux Environment
                </span>
              </div>

              <h3 className="project-title">Linux Monitoring Platform</h3>
            </div>

            <a
              href="https://github.com/CHDINESHKARTHIK"
              target="_blank"
              rel="noreferrer"
              className="project-github-btn"
            >
              GitHub Profile <span>↗</span>
            </a>
          </div>

          <p className="project-description">
            An independently developed Linux system monitoring platform that
            collects, stores, and visualizes system resource metrics using
            Python, FastAPI, PostgreSQL, and a web dashboard.
          </p>

          <div className="project-scope-note">
            <span className="scope-label">Current Scope:</span> Currently
            monitors the Linux environment running inside WSL2 rather than the
            entire Windows host.
          </div>

          <div className="project-tech">
            <p className="project-subheading">Technology Stack</p>
            <ul className="project-tech-list" aria-label="Technology stack">
              {techStack.map((tech) => (
                <li key={tech} className="project-tech-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-divider"></div>

          <div className="project-details-grid">
            <div>
              <p className="project-subheading">Implemented Features</p>
              <ul className="project-feature-list">
                {implementedFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-side-panel">
              <div className="project-panel-box">
                <p className="project-subheading">Resource Health States</p>
                <div className="health-states">
                  <span className="health-pill health-healthy">Healthy</span>
                  <span className="health-pill health-warning">Warning</span>
                  <span className="health-pill health-critical">Critical</span>
                  <span className="health-pill health-unavailable">
                    Unavailable
                  </span>
                </div>
              </div>

              <div className="project-panel-box">
                <p className="project-subheading">
                  Planned Future Improvements
                </p>
                <p className="future-note">
                  Areas scoped for future iterations (not yet implemented):
                </p>
                <ul className="project-future-list">
                  {futureImprovements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;
