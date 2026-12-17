'use client';

import { useState } from 'react';
import { CONTACT } from '@/lib/profile';
import styles from './Contact.module.css';

const services = [
  ['Website', 'Tell me about your audience and what you want visitors to do.'],
  ['Web app', 'Which task should your team or customers be able to complete?'],
  ['App development', 'Which devices do you want to support and what is the main feature?'],
];

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Select the address above to copy it.');
    }
  }
  const [service, setService] = useState(0);
  const [name, description] = services[service];
  const draft = encodeURIComponent(`Hi Gautam,\n\nProject: ${name}\nGoal: \nAudience: \nTimeline: \nBudget range: `);

  const [user, domain] = CONTACT.email.split('@');
  return (
    <section id="contact" aria-labelledby="contact-heading">
      <div className={`wrap ${styles.panel}`}>
        <div>
          <h2 id="contact-heading" className={`stroke ${styles.heading}`}>Get in touch</h2>
          <p className={styles.note}>I’m available for permanent software engineering roles and freelance projects.</p>

          <a className={styles.mail} href={`mailto:${CONTACT.email}`}>
            <span className={styles.address}>{user}<wbr />@{domain}</span>
            <span aria-hidden="true">→</span>
          </a>
          <div className={styles.copy}>
            <button onClick={copyEmail}>Copy email</button>
            <span role="status">{copyStatus}</span>
          </div>
          <ul className={styles.links}>
            <li><a href={`tel:${CONTACT.tel}`}>{CONTACT.phone}</a></li>
            <li>
              <a href={CONTACT.linkedin.url} target="_blank" rel="noopener noreferrer">
                LinkedIn<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
              </a>
            </li>
            <li>
              <a href={CONTACT.github.url} target="_blank" rel="noopener noreferrer">
                GitHub<span className="sr-only"> (opens in a new tab)</span> <span aria-hidden="true">↗</span>
              </a>
            </li>
          </ul>
        </div>
        <div className={styles.brief}>
          <h3>Start a project</h3>
          {services.map(([label], index) => (
            <button key={label} aria-pressed={service === index} onClick={() => setService(index)}>{label}</button>
          ))}
          <p aria-live="polite">{description}</p>
          <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(name + ' project')}&body=${draft}`}>Draft an email <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
