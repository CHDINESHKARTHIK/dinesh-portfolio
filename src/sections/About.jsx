import './About.css';

const highlights = [
  {
    index: '01',
    label: 'Current Role',
    title: 'LTIMindtree',
    description:
      'Working in enterprise technology environments, building hands-on experience in operations, troubleshooting, and dependable service delivery.',
  },
  {
    index: '02',
    label: 'Career Focus',
    title: 'SRE, Cloud & FDE',
    description:
      'Preparing for Site Reliability Engineering and Forward Deployed Engineering with a strong interest in Cloud Engineering, reliability, and practical problem solving.',
  },
  {
    index: '03',
    label: 'Independent Project',
    title: 'Linux Monitoring Platform',
    description:
      'Built an independent engineering project to collect, store, and visualize Linux system telemetry using Python, APIs, SQL, and observability concepts.',
  },
  {
    index: '04',
    label: 'Shared Foundation',
    title: 'Systems & Communication',
    description:
      'Combining Linux, networking, Python automation, cloud infrastructure, system design, and clear technical communication to solve real-world problems.',
  },
];

function About() {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-header">
          <p className="section-label">ABOUT ME</p>
          <h2 className="section-title">
            Driven by curiosity, <span>grounded in reliability.</span>
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-story">
            <p>
              I am currently working at <strong>LTIMindtree</strong>, where I
              gain practical exposure to enterprise systems, technical
              troubleshooting, and keeping production workflows dependable.
            </p>

            <p>
              I am actively preparing for roles in{' '}
              <strong>Site Reliability Engineering (SRE)</strong> and{' '}
              <strong>Forward Deployed Engineering (FDE)</strong>, while
              keeping <strong>Cloud Engineering</strong> as a central technical
              interest. Both paths appeal to me because they sit at the
              intersection of reliable systems, hands-on engineering, and
              solving real-world technical problems.
            </p>

            <p>
              My focus is on building a unified engineering foundation across{' '}
              <strong>
                Linux and operating systems, networking, Python automation, APIs
                and integrations, SQL and databases, cloud infrastructure, and
                system design
              </strong>
              —paired with structured troubleshooting and clear technical
              communication.
            </p>

            <p>
              To apply these fundamentals independently, I built a{' '}
              <strong>Linux Monitoring Platform</strong> as a personal
              engineering project to collect, analyze, and visualize host
              telemetry. Projects like this help me deepen my systems
              understanding and build practical, end-to-end solutions.
            </p>
          </div>

          <div className="about-cards">
            {highlights.map((item) => (
              <article key={item.index} className="about-card">
                <div className="about-card-top">
                  <span className="about-card-label">{item.label}</span>
                  <span className="about-card-index">{item.index}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
