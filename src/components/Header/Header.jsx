import { useState } from 'react';
import './Header.css';
import { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TopBar from '../TopBar/TopBar';

function Header() {
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (window.innerWidth <= 640 && headerRef.current && !headerRef.current.contains(event.target)) {
        setIsServicesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('pointerdown', handleClickOutside);
    return () => document.removeEventListener('pointerdown', handleClickOutside)
  }, []);

  return (
    <>
      <TopBar />
      <header ref={headerRef} className="site-header">
        <Link to="/" className="logo" >
          HarbSew
        </Link>

        {/* Hamburger button: hidden on desktop, shown on mobile */}
        <button
          type="button"
          className="hamburger-btn"
          aria-label="Toggle navigation menu"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {isMobileMenuOpen ? (
              <path d="M18 6L6 18M6 6l12 12" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        <nav className={isMobileMenuOpen ? 'nav-menu open' : 'nav-menu'}>
          <Link className="nav-links" to="/" >
            Home
          </Link>

          <Link className="nav-links" to="/machines">
            Machines
          </Link>

          <div
            className={isServicesOpen ? 'dropdown open' : 'dropdown'}
            onMouseEnter={() => window.innerWidth > 640 && setIsServicesOpen(true)}
            onMouseLeave={() => window.innerWidth > 640 && setIsServicesOpen(false)}
          >
            <button
              type="button"
              className="dropdown-btn"
              onClick={() => setIsServicesOpen(!isServicesOpen)}

            >
              Services
              <svg
                className={isServicesOpen ? 'chevron open' : 'chevron'}
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"

              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>

            <div className="dropdown-drawer">
              <div className="dropdown-menu">
                <a className="dropdown-links" href="#repairs">
                  All Repairs
                </a>
                <a className="dropdown-links" href="#drop-off" >
                  Drop-Off
                </a>
                <a className="dropdown-links" href="#same-day" >
                  Same-Day
                </a>
                <a className="dropdown-links" href="#call-out">
                  Call-Out
                </a>
              </div>
            </div>
          </div>

          <Link className="nav-links" to="/contact">
            Contact
          </Link>
        </nav>
      </header>
    </>
  );
}

export default Header;
