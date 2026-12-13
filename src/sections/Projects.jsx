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

const aiAssistantTechStack = [
  'Python',
  'FastAPI',
  'Google Gemini API',
  'Scikit-learn',
  'TF-IDF',
  'PyPDF',
  'JavaScript',
  'HTML',
  'CSS',
  'Python Unittest',
];

const aiAssistantFeatures = [
  'PDF SOP document ingestion and text extraction.',
  'Document chunking and TF-IDF-based retrieval.',
  'Gemini-powered incident analysis.',
  'Diagnostic command output analysis.',
  'Evidence references with document names and page numbers.',
  'Safe, human-reviewed troubleshooting recommendations.',
];

const aiAssistantFutureImprovements = [
  'Persistent vector or SQLite SOP storage',
  'Semantic embedding and hybrid retrieval',
  'Multi-turn incident session persistence',
  'Ticketing and observability integrations',
];

const aiAssistantWorkflowSteps = [
  {
    number: '01',
    title: 'SOP Document Upload',
    route: 'POST /upload-sop',
    description:
      'Engineers upload PDF Standard Operating Procedures through the workspace, validated for PDF structure and size.',
  },
  {
    number: '02',
    title: 'Document Processing',
    route: 'pypdf → chunk_documents()',
    description:
      'Extracts PDF text per page, splits content into overlapping chunks, and preserves document ID, filename, and 1-based page numbers.',
  },
  {
    number: '03',
    title: 'Knowledge Retrieval',
    route: 'TfidfVectorizer → cosine_similarity',
    description:
      'Uses TF-IDF-based lexical retrieval to rank and select the most relevant troubleshooting SOP chunks for the incident.',
  },
  {
    number: '04',
    title: 'AI Incident Analysis',
    route: 'POST /resolve → Gemini API',
    description:
      'Passes the incident description and retrieved SOP evidence as untrusted data to Google Gemini to generate grounded guidance.',
  },
  {
    number: '05',
    title: 'Diagnostic Output Analysis',
    route: 'POST /analyze-diagnostics',
    description:
      'Allows engineers to manually run checks externally and submit diagnostic command output for follow-up SOP-grounded analysis.',
  },
  {
    number: '06',
    title: 'Resolution Guidance',
    route: 'Cited Sources → Human Review',
    description:
      'Presents evidence-backed troubleshooting recommendations with document and page references for human review without executing commands.',
  },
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

        <article className="project-card">
          <div className="project-card-top">
            <div>
              <div className="project-badges">
                <span className="project-badge project-badge-personal">
                  Personal Project
                </span>
                <span className="project-badge project-badge-scope">
                  AI-powered Incident Troubleshooting
                </span>
              </div>

              <h3 className="project-title">
                AI Incident Resolution Assistant
              </h3>
            </div>

            <a
              href="https://github.com/CHDINESHKARTHIK/ai-incident-resolution-assistant"
              target="_blank"
              rel="noreferrer"
              className="project-github-btn"
            >
              GitHub Repository <span>↗</span>
            </a>
          </div>

          <p className="project-description">
            Built an AI-powered incident troubleshooting assistant that helps
            engineers investigate technical incidents using uploaded PDF
            Standard Operating Procedures (SOPs).
          </p>

          <p className="project-description">
            The application uses Retrieval-Augmented Generation (RAG),
            TF-IDF-based document retrieval, and Google Gemini to generate
            evidence-grounded troubleshooting guidance. It also supports
            diagnostic command output analysis for follow-up investigation.
          </p>

          <div className="project-scope-note">
            <span className="scope-label">Safety &amp; Grounding:</span> Treats
            uploaded SOPs and pasted diagnostic outputs strictly as untrusted
            data, never executes commands automatically, and grounds guidance in
            cited document names and page numbers.
          </div>

          <div className="project-tech">
            <p className="project-subheading">Technology Stack</p>
            <ul
              className="project-tech-list"
              aria-label="AI Incident Resolution Assistant technology stack"
            >
              {aiAssistantTechStack.map((tech) => (
                <li key={tech} className="project-tech-tag">
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="project-divider"></div>

          <div className="project-details-grid">
            <div>
              <p className="project-subheading">Key Features</p>
              <ul className="project-feature-list">
                {aiAssistantFeatures.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>

            <div className="project-side-panel">
              <div className="project-panel-box">
                <p className="project-subheading">Analysis Response States</p>
                <div className="health-states">
                  <span className="health-pill health-healthy">Uploaded</span>
                  <span className="health-pill health-healthy">
                    Guidance Generated
                  </span>
                  <span className="health-pill health-warning">
                    Insufficient Evidence
                  </span>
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
                  {aiAssistantFutureImprovements.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="project-divider"></div>

          <div className="project-workflow">
            <p className="project-subheading">System Workflow</p>
            <div className="project-workflow-grid">
              {aiAssistantWorkflowSteps.map((step) => (
                <div key={step.number} className="project-workflow-card">
                  <div className="project-workflow-top">
                    <span className="project-workflow-number">
                      {step.number}
                    </span>
                    <code className="project-workflow-route">{step.route}</code>
                  </div>
                  <h4 className="project-workflow-title">{step.title}</h4>
                  <p className="project-workflow-desc">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Projects;
