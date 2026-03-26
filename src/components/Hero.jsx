import { useEffect, useState } from 'react';
import '../styles/hero.css';
import '../styles/section.css';
import '../styles/global.css';
import '../styles/resources.css';
import { heroContent } from '../constants/heroConstants';

const resourceIcons = {
  doc: (
    <svg viewBox="0 0 24 24" className="resource-icon">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  ),
  github: (
    <svg viewBox="0 0 24 24" className="resource-icon">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  huggingface: (
    <svg viewBox="0 0 24 24" className="resource-icon">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  collaborate: (
    <svg viewBox="0 0 24 24" className="resource-icon x-icon">
      <path d="M3 8h6v6H3z" />
      <path d="M15 3h6v6h-6z" />
      <path d="M15 15h6v6h-6z" />
    </svg>
  ),
};

function Hero() {
  const [stars, setStars] = useState('0');
  const [forks, setForks] = useState('0');

  useEffect(() => {
    async function fetchRepoMetrics() {
      try {
        const response = await fetch('https://api.github.com/repos/gaash-lab/QTrack');
        const data = await response.json();
        if (data.stargazers_count !== undefined) setStars(data.stargazers_count);
        if (data.forks_count !== undefined) setForks(data.forks_count);
      } catch (error) {
        console.error('GitHub fetch error:', error);
      }
    }
    fetchRepoMetrics();
  }, []);

  const {
    motText,
    animatedText,
    description,
    cta,
    authors,
    creditLegend,
    affiliations,
    resources,
    diagram,
  } = heroContent;

  return (
    <section id="hero" className="hero-section" style={{ background: 'var(--color-surface)' }}>
      <div className="title-wrapper">
        <img src="logo.png" alt="QTrack Icon" className="title-icon" />
        <h1 className="main-title" style={{ color: 'var(--color-primary)' }}>
          {motText.split('').map((char, index) => (
            <span
              key={index}
              className="reveal-char-title"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          ))}
        </h1>
      </div>

      <p className="subtitle">
        {animatedText.split('').map((char, index) => (
          <span
            key={index}
            className="reveal-char"
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </p>

      <p className="description" style={{ color: 'var(--color-text-muted)' }}>
        <strong>TLDR; </strong>
        {description}
      </p>

      <div className="authors-section">
        <h3 className="section-title">Authors</h3>
        <div className="authors-list">
          <p>
            {authors.map((author, index) => (
              <span key={author.name}>
                <a href={author.href || '#'} target="_blank" rel="noopener noreferrer">
                  {author.name}
                </a>
                <sup className="affiliation-marker">{author.affiliationMarker}</sup>
                {index !== authors.length - 1 && ', '}
              </span>
            ))}
          </p>
          <p className="equal-contribution">
            {creditLegend.map(({ symbol, label }) => (
              <span key={symbol} style={{ marginRight: '1rem' }}>
                <sup className="affiliation-marker">{symbol}</sup> {label}
              </span>
            ))}
          </p>
          <p className="affiliations">
            {affiliations.map(({ marker, description }) => (
              <span key={marker} style={{ display: 'block', marginBottom: '0.25rem' }}>
                <sup className="affiliation-marker">{marker}</sup> {description}
              </span>
            ))}
          </p>
        </div>
      </div>

      <a
        href={cta.href}
        className="cta-button"
        target="_blank"
        rel="noopener noreferrer"
          style={{
            backgroundColor: 'var(--button-primary-background)',
            color: 'var(--button-primary-color)',
          }}
      >
        <svg height="22" viewBox="0 0 16 16" fill="white" aria-hidden="true">
          <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 
            0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13
            -.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 
            2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 
            0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 
            0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 
            1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82 
            .44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 
            0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 
            0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 
            8.013 0 0016 8c0-4.42-3.58-8-8-8z"
          />
        </svg>
        <span className="button-text">{cta.label}</span>
        <div className="repo-stats">
          <div className="stat-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M12 17.27L18.18 21 16.54 13.97 
               22 9.24 14.81 8.63 
               12 2 9.19 8.63 
               2 9.24 7.46 13.97 
               5.82 21 12 17.27Z"
              />
            </svg>
            {stars}
          </div>
          <div className="stat-item">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
              <path d="M5 5.372v.878c0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75v-.878a2.25 2.25 0 1 1 1.5 0v.878a2.25 2.25 0 0 1-2.25 2.25h-1.5v2.128a2.251 2.251 0 1 1-1.5 0V8.5h-1.5A2.25 2.25 0 0 1 3.5 6.25v-.878a2.25-2.25 0 1 1 1.5 0ZM5 3.25a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Zm6.75.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 8.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0Z" />
            </svg>
            {forks}
          </div>
        </div>
      </a>

      <section className="resources-section">
        <h3 className="resources-title">Resources</h3>
        <div className="resources-buttons">
          {resources.map(resource => (
            <a
              key={resource.label}
              href={resource.href}
              className="resource-button"
              target="_blank"
              rel="noopener noreferrer"
            >
              {resourceIcons[resource.icon]}
              <span>{resource.label}</span>
            </a>
          ))}
        </div>
      </section>

      <div className="diagram-placeholder">
        <img src={diagram.src} alt={diagram.alt} />
        <p
          style={{
            textAlign: 'center',
            color: '#888',
            marginTop: '0.75rem',
          }}
        >
          <strong>{diagram.caption}</strong>
        </p>
      </div>
    </section>
  );
}

export default Hero;
