import './Architecture.css';

/* Editable architecture nodes: update titles, modules, or descriptions here */
const architectureNodes = [
  {
    id: 'wsl2',
    step: '01',
    tag: 'Runtime Environment',
    title: 'WSL2 Ubuntu Linux',
    module: 'Local Linux Host',
    description:
      'Provides the Linux kernel, filesystem (/), network interfaces, and process table targeted by telemetry.',
  },
  {
    id: 'monitor',
    step: '02',
    tag: 'Telemetry Collector',
    title: 'Python + psutil',
    module: 'monitor.py',
    description:
      'Samples CPU, memory, root disk, per-interface network counters/speeds, and top 10 CPU/RAM processes.',
  },
  {
    id: 'scheduler',
    step: '03',
    tag: 'Background Worker',
    title: 'Background Scheduler',
    module: 'scheduler.py',
    description:
      'Runs a periodic 30-second HTTP loop sending POST /metrics/record requests to trigger snapshot recording.',
  },
  {
    id: 'api',
    step: '04',
    tag: 'REST Backend',
    title: 'FastAPI Service',
    module: 'main.py',
    description:
      'Serves the dashboard UI and exposes GET /metrics, GET /metrics/history, POST /metrics/record, and GET /health.',
  },
  {
    id: 'database',
    step: '05',
    tag: 'Relational Storage',
    title: 'PostgreSQL Persistence',
    module: 'db.py → system_metrics',
    description:
      'Connects via environment variables and persists periodic CPU, memory, and disk snapshots.',
  },
  {
    id: 'dashboard',
    step: '06',
    tag: 'Web Client',
    title: 'Browser Dashboard',
    module: 'JavaScript + Chart.js',
    description:
      'Fetches live telemetry and historical series from FastAPI to render real-time views and utilization charts.',
  },
];

/* Editable data flow stages representing the runtime request paths */
const dataFlowSteps = [
  {
    number: '01',
    title: 'Periodic Snapshot Recording',
    route: 'scheduler.py → POST /metrics/record → main.py',
    description:
      'Every 30 seconds, the background scheduler sends a POST /metrics/record request to the FastAPI backend.',
  },
  {
    number: '02',
    title: 'Collection & Database Storage',
    route: 'main.py → monitor.py → db.py → PostgreSQL',
    description:
      'FastAPI invokes monitor.py to sample current resources and stores CPU, memory, and disk snapshots in PostgreSQL.',
  },
  {
    number: '03',
    title: 'Live & Historical API Queries',
    route: 'Browser → GET /metrics & GET /metrics/history',
    description:
      'The browser dashboard requests real-time host metrics via GET /metrics and time-range history via GET /metrics/history.',
  },
  {
    number: '04',
    title: 'Dashboard Rendering',
    route: 'FastAPI JSON → JavaScript + Chart.js',
    description:
      'The UI displays live utilization, network and process tables, health states, and historical CPU, RAM, and disk charts.',
  },
];

const persistedMetrics = [
  'CPU utilization percentage snapshots',
  'Memory (RAM) usage percentage, used GB, and total GB',
  'Root filesystem (/) disk usage percentage, used GB, and total GB',
  'Retrieved via GET /metrics/history for Chart.js historical charts',
];

const liveOnlyMetrics = [
  'Per-interface network byte/packet counters and upload/download speeds',
  'Top 10 processes by CPU utilization and physical RAM (RSS)',
  'Fetched on demand via GET /metrics (not stored historically in PostgreSQL)',
];

function Architecture() {
  return (
    <section
      className="architecture section"
      id="architecture"
      aria-labelledby="architecture-heading"
    >
      <div className="container">
        <div className="architecture-header">
          <p className="section-label">ENGINEERING ARCHITECTURE</p>
          <h2 className="section-title" id="architecture-heading">
            How the <span>Monitoring Platform</span> Works.
          </h2>
          <p className="section-description">
            System design and data flow of my personal Linux Monitoring
            Platform—showing how metrics move from the WSL2 Ubuntu environment
            through FastAPI and PostgreSQL to the browser dashboard.
          </p>
        </div>

        <div className="arch-scope-banner" role="note">
          <span className="arch-scope-label">Environment Scope:</span> Monitoring
          runs locally inside the <strong>WSL2 Ubuntu Linux</strong>{' '}
          environment and reflects that Linux environment rather than the entire
          Windows host.
        </div>

        <div className="arch-diagram" aria-label="System architecture diagram">
          <div className="arch-diagram-header">
            <span className="arch-diagram-title">
              SYSTEM ARCHITECTURE COMPONENTS
            </span>
            <span className="arch-diagram-subtitle">
              Single-host local pipeline · FastAPI + PostgreSQL + Chart.js
            </span>
          </div>

          <div className="arch-diagram-lanes">
            <div className="arch-lane">
              <p className="arch-lane-label">Host &amp; Collection Layer</p>
              <div className="arch-lane-nodes">
                {architectureNodes.slice(0, 2).map((node, index) => (
                  <div key={node.id} className="arch-node-wrapper">
                    <article className="arch-node" tabIndex={0}>
                      <div className="arch-node-top">
                        <span className="arch-node-tag">{node.tag}</span>
                        <span className="arch-node-step">{node.step}</span>
                      </div>
                      <h3>{node.title}</h3>
                      <code className="arch-node-module">{node.module}</code>
                      <p>{node.description}</p>
                    </article>
                    {index === 0 && (
                      <div className="arch-connector" aria-hidden="true">
                        <span>samples</span>
                        <span className="arch-arrow">→</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="arch-vertical-link" aria-hidden="true">
              <span>collect_metrics() &amp; scheduled POST /metrics/record</span>
              <span className="arch-arrow-down">↓</span>
            </div>

            <div className="arch-lane">
              <p className="arch-lane-label">API, Scheduling &amp; Storage Layer</p>
              <div className="arch-lane-nodes arch-lane-three">
                {architectureNodes.slice(2, 5).map((node, index) => (
                  <div key={node.id} className="arch-node-wrapper">
                    <article className="arch-node" tabIndex={0}>
                      <div className="arch-node-top">
                        <span className="arch-node-tag">{node.tag}</span>
                        <span className="arch-node-step">{node.step}</span>
                      </div>
                      <h3>{node.title}</h3>
                      <code className="arch-node-module">{node.module}</code>
                      <p>{node.description}</p>
                    </article>
                    {index < 2 && (
                      <div className="arch-connector" aria-hidden="true">
                        <span>{index === 0 ? '30s POST' : 'SQL'}</span>
                        <span className="arch-arrow">→</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="arch-vertical-link" aria-hidden="true">
              <span>GET /metrics (live) &amp; GET /metrics/history (stored)</span>
              <span className="arch-arrow-down">↓</span>
            </div>

            <div className="arch-lane">
              <p className="arch-lane-label">Presentation Layer</p>
              <div className="arch-lane-single">
                {architectureNodes.slice(5).map((node) => (
                  <article key={node.id} className="arch-node arch-node-wide" tabIndex={0}>
                    <div className="arch-node-top">
                      <span className="arch-node-tag">{node.tag}</span>
                      <span className="arch-node-step">{node.step}</span>
                    </div>
                    <div className="arch-node-wide-body">
                      <div>
                        <h3>{node.title}</h3>
                        <code className="arch-node-module">{node.module}</code>
                      </div>
                      <p>{node.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="arch-flow-section">
          <h3 className="arch-block-heading">End-to-End Data Flow</h3>
          <div className="arch-flow-grid">
            {dataFlowSteps.map((flow) => (
              <article key={flow.number} className="arch-flow-card" tabIndex={0}>
                <div className="arch-flow-top">
                  <span className="arch-flow-number">{flow.number}</span>
                  <code className="arch-flow-route">{flow.route}</code>
                </div>
                <h4>{flow.title}</h4>
                <p>{flow.description}</p>
              </article>
            ))}
          </div>
        </div>

        <div className="arch-boundary-grid">
          <article className="arch-data-card arch-data-persisted" tabIndex={0}>
            <div className="arch-data-header">
              <span className="arch-data-badge badge-persisted">
                Stored Historically
              </span>
              <span className="arch-data-target">PostgreSQL · system_metrics</span>
            </div>
            <h3>Historical Snapshots</h3>
            <p className="arch-data-intro">
              Persisted periodically by <code>scheduler.py</code> via{' '}
              <code>POST /metrics/record</code> and charted over time in the
              dashboard.
            </p>
            <ul className="arch-data-list">
              {persistedMetrics.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="arch-data-card arch-data-live" tabIndex={0}>
            <div className="arch-data-header">
              <span className="arch-data-badge badge-live">Live-Only</span>
              <span className="arch-data-target">On-Demand · GET /metrics</span>
            </div>
            <h3>Real-Time System Inspection</h3>
            <p className="arch-data-intro">
              Sampled live by <code>monitor.py</code> whenever the dashboard
              requests <code>GET /metrics</code>; not written to PostgreSQL
              history.
            </p>
            <ul className="arch-data-list">
              {liveOnlyMetrics.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

export default Architecture;
