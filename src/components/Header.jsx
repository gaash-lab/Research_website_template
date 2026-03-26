import '../styles/header.css';
import { headerConstants } from '../constants/headerConstants';

const githubIcon = (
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
      8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const dropdownIcon = (
  <svg
    className="dropdown-icon"
    width="12"
    height="12"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
  >
    <polyline points="6 9 12 15 18 9"></polyline>
  </svg>
);

function Header() {
  const { badgeLink, navLinks } = headerConstants;

  return (
    <header style={{ backgroundColor: 'var(--color-card)' }}>
      <div className="container">
        <a href={badgeLink.href} className="info-badge" aria-label={badgeLink.ariaLabel}>
          <img src={badgeLink.icon} alt="" className="badge-icon" />
          <span className="badge-text">
            <strong>{badgeLink.label}</strong>
          </span>
        </a>

        <div className="nav-wrapper">
          <nav className="main-nav">
            <ul>
              {navLinks.map(link => (
                <li key={link.label} className={link.dropdown ? 'dropdown' : ''}>
                  {!link.dropdown ? (
                    <a
                      href={link.href}
                      target={link.external ? '_blank' : '_self'}
                      rel={link.external ? 'noopener noreferrer' : undefined}
                      className={link.extraClass}
                    >
                      {link.iconName === 'github' ? (
                        <>
                          <div className="repo-icon">{githubIcon}</div>
                          {link.label}
                        </>
                      ) : (
                        link.label
                      )}
                    </a>
                  ) : (
                    <>
                      <a href="#" className="dropdown-toggle">
                        {link.label}
                        {dropdownIcon}
                      </a>
                      <div className="dropdown-menu">
                        {link.dropdown.map(item => (
                          <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? '_blank' : '_self'}
                            rel={item.external ? 'noopener noreferrer' : undefined}
                          >
                            {item.label}
                          </a>
                        ))}
                      </div>
                    </>
                  )}
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
