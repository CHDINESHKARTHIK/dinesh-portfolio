import './Skills.css';

const skillCategories = [
  {
    id: 'programming',
    index: '01',
    title: 'Programming & Scripting',
    icon: '</>',
    skills: [
      { name: 'Python' },
      { name: 'Java' },
      { name: 'SQL' },
      { name: 'PowerShell' },
    ],
  },
  {
    id: 'linux-os',
    index: '02',
    title: 'Linux & Operating Systems',
    icon: '>_',
    skills: [
      { name: 'Linux' },
      { name: 'Ubuntu' },
      { name: 'Windows Server' },
      { name: 'Process Management' },
      { name: 'Service Management' },
    ],
  },
  {
    id: 'networking',
    index: '03',
    title: 'Networking',
    icon: '⇄',
    skills: [
      { name: 'TCP/IP' },
      { name: 'DNS' },
      { name: 'HTTP/HTTPS' },
      { name: 'Network Troubleshooting' },
    ],
  },
  {
    id: 'cloud',
    index: '04',
    title: 'Cloud & Infrastructure',
    icon: '☁',
    skills: [
      { name: 'AWS' },
      { name: 'Microsoft Azure' },
      { name: 'Cloud Infrastructure' },
    ],
  },
  {
    id: 'backend',
    index: '05',
    title: 'Backend & Databases',
    icon: '⛁',
    skills: [
      { name: 'FastAPI' },
      { name: 'PostgreSQL' },
      { name: 'REST APIs' },
    ],
  },
  {
    id: 'monitoring',
    index: '06',
    title: 'Monitoring & Observability',
    icon: '∿',
    skills: [
      { name: 'psutil' },
      { name: 'Chart.js' },
      { name: 'System Monitoring' },
      { name: 'Metrics Collection' },
    ],
  },
  {
    id: 'system-design',
    index: '07',
    title: 'System Design',
    icon: '◈',
    skills: [
      { name: 'Scalability' },
      { name: 'Availability' },
      { name: 'Reliability' },
      { name: 'Database Design' },
      { name: 'Distributed Systems Fundamentals' },
    ],
  },
  {
    id: 'tools',
    index: '08',
    title: 'Developer Tools',
    icon: '⌘',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'WSL2' },
      { name: 'Docker (Learning)', learning: true },
    ],
  },
];

function Skills() {
  return (
    <section className="skills section" id="skills" aria-labelledby="skills-heading">
      <div className="container">
        <div className="skills-header">
          <p className="section-label">TECHNICAL SKILLS</p>
          <h2 className="section-title" id="skills-heading">
            Core stack for <span>reliable infrastructure.</span>
          </h2>
          <p className="section-description">
            Technologies, systems concepts, and engineering tools I use across
            Linux administration, cloud infrastructure, backend development, and
            observability.
          </p>
        </div>

        <div className="skills-grid">
          {skillCategories.map((category) => (
            <article key={category.id} className="skill-card">
              <div className="skill-card-header">
                <div className="skill-icon" aria-hidden="true">
                  {category.icon}
                </div>
                <span className="skill-index">{category.index}</span>
              </div>

              <h3 className="skill-card-title">{category.title}</h3>

              <ul className="skill-tags" aria-label={category.title}>
                {category.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={
                      skill.learning ? 'skill-tag skill-tag-learning' : 'skill-tag'
                    }
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
