import './Hero.css';

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="container hero-container">
        <div className="hero-content">
          <div className="hero-status">
            <span className="status-dot"></span>
            Aspiring SRE &amp; Forward Deployed Engineer
          </div>

          <p className="hero-intro">HELLO, I'M DINESH KARTHEEK</p>

          <h1>
            Building reliable systems.
            <span> Solving complex problems.</span>
          </h1>

          <p className="hero-description">
            I am passionate about building reliable systems, solving complex
            technical problems, and developing practical engineering solutions. My
            interests include Linux, cloud infrastructure, networking,
            distributed systems, automation, system design, and customer-focused
            problem solving.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="hero-primary-btn">
              Explore My Projects <span>↗</span>
            </a>

            <a
              href="https://github.com/CHDINESHKARTHIK"
              target="_blank"
              rel="noreferrer"
              className="hero-secondary-btn"
            >
              GitHub <span>↗</span>
            </a>
          </div>

          <div className="hero-interests">
            <span>Linux</span>
            <span>Cloud Infrastructure</span>
            <span>Networking</span>
            <span>Automation &amp; APIs</span>
            <span>System Design</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Engineering interests">
          <div className="visual-glow"></div>

          <div className="visual-card">
            <div className="visual-card-header">
              <span>ENGINEERING FOCUS</span>
              <span className="visual-indicator"></span>
            </div>

            <div className="visual-main">
              <div className="visual-icon">⌘</div>
              <h2>Reliable Systems</h2>
              <p>Design · Automate · Solve</p>
            </div>

            <div className="visual-divider"></div>

            <div className="visual-metrics">
              <div>
                <span>01</span>
                <p>Infrastructure</p>
              </div>
              <div>
                <span>02</span>
                <p>Automation</p>
              </div>
              <div>
                <span>03</span>
                <p>Problem Solving</p>
              </div>
            </div>
          </div>

          <div className="floating-tag tag-linux">Linux</div>
          <div className="floating-tag tag-cloud">Cloud</div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
