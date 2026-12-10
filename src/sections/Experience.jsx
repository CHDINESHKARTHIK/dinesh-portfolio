import './Experience.css';

const responsibilities = [
  'Supporting enterprise application and infrastructure operations.',
  'Investigating incidents and assisting with ticket resolution.',
  'Performing Linux and Windows troubleshooting.',
  'Supporting application monitoring and production operations.',
  'Working in an enterprise environment involving AWS, Boomi, Quantum Metric and Snowflake.',
  'Assisting with database and network troubleshooting.',
  'Collaborating with support teams to maintain application availability and stability.',
];

const environmentTags = [
  'AWS',
  'Boomi',
  'Quantum Metric',
  'Snowflake',
  'Linux',
  'Windows',
];

function Experience() {
  return (
    <section
      className="experience section"
      id="experience"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="experience-header">
          <p className="section-label">EXPERIENCE</p>
          <h2 className="section-title" id="experience-heading">
            Professional <span>Experience.</span>
          </h2>
          <p className="section-description">
            Hands-on enterprise operations and support experience maintaining
            application stability, investigating incidents, and troubleshooting
            across cloud and systems environments.
          </p>
        </div>

        <div className="experience-timeline">
          <div className="timeline-track" aria-hidden="true">
            <span className="timeline-dot"></span>
          </div>

          <article className="experience-card">
            <div className="experience-card-top">
              <div>
                <p className="experience-company">LTIMindtree</p>
                <h3 className="experience-role">L1.5 Support Engineer</h3>
                <p className="experience-client">
                  Client Project: <span>Shake Shack</span>
                </p>
              </div>

              <div className="experience-meta">
                <span className="experience-duration">May 2026 – Present</span>
              </div>
            </div>

            <div className="experience-divider"></div>

            <div className="experience-body">
              <p className="experience-subheading">Key Responsibilities</p>
              <ul className="experience-list">
                {responsibilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="experience-tags" aria-label="Enterprise environment tools">
              {environmentTags.map((tag) => (
                <span key={tag} className="experience-tag">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Experience;
