import { useEffect, useRef, useState } from 'react';
import './Contact.css';

const EMAIL = 'dineshkartheek2327@gmail.com';
const GITHUB_URL = 'https://github.com/CHDINESHKARTHIK';

function Contact() {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = EMAIL;
        textArea.setAttribute('readonly', '');
        textArea.style.position = 'absolute';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
      }, 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      className="contact section"
      id="contact"
      aria-labelledby="contact-heading"
    >
      <div className="container">
        <div className="contact-header">
          <p className="section-label">CONTACT</p>
          <h2 className="section-title" id="contact-heading">
            Let&apos;s <span>connect.</span>
          </h2>
          <p className="section-description">
            I&apos;m interested in connecting with engineers, recruiters, and
            teams working on challenging engineering problems, reliable
            infrastructure, and scalable systems.
          </p>
        </div>

        <div className="contact-grid">
          <article className="contact-card">
            <div className="contact-card-top">
              <span className="contact-card-label">Email</span>
              <span className="contact-card-icon" aria-hidden="true">
                @
              </span>
            </div>

            <h3>Direct Message</h3>

            <a href={`mailto:${EMAIL}`} className="contact-link">
              {EMAIL} <span aria-hidden="true">↗</span>
            </a>

            <div className="contact-card-actions">
              <button
                type="button"
                className={
                  copied
                    ? 'contact-copy-btn contact-copy-btn-copied'
                    : 'contact-copy-btn'
                }
                onClick={handleCopyEmail}
              >
                {copied ? 'Copied to clipboard' : 'Copy email'}
              </button>
              <span className="sr-only" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>
          </article>

          <article className="contact-card">
            <div className="contact-card-top">
              <span className="contact-card-label">GitHub</span>
              <span className="contact-card-icon" aria-hidden="true">
                &lt;/&gt;
              </span>
            </div>

            <h3>Code &amp; Projects</h3>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              github.com/CHDINESHKARTHIK <span aria-hidden="true">↗</span>
            </a>

            <p className="contact-card-note">
              Explore repositories and personal engineering work.
            </p>
          </article>

          <article className="contact-card">
            <div className="contact-card-top">
              <span className="contact-card-label">Location</span>
              <span className="contact-card-icon" aria-hidden="true">
                ⌖
              </span>
            </div>

            <h3>Based In</h3>

            <p className="contact-location">Hyderabad, India</p>

            <p className="contact-card-note">
              Open to conversations about SRE, Cloud, and Forward Deployed
              Engineering opportunities.
            </p>
          </article>
        </div>

        <div className="contact-closing">
          <p className="contact-closing-text">
            Let&apos;s build reliable systems and solve meaningful engineering
            problems.
          </p>
          <p className="contact-footer-meta">Dinesh Kartheek · Portfolio</p>
        </div>
      </div>
    </section>
  );
}

export default Contact;
