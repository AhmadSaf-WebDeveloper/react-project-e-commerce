import './Footer.css';

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              HarbSew
            </a>
            <p className="footer-tagline footer-start">
              Domestic and industrial sewing machines, genuine Juki, Brother, Janome &amp; Singer parts, and in-house workshop servicing.
            </p>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Shop Machines</h3>
            <ul className="footer-list">
              <li>
                <a href="#domestic">Domestic Machines</a>
              </li>
              <li>
                <a href="#industrial">Industrial Machines</a>
              </li>
              <li>
                <a href="#keyhole">Keyhole Machines</a>
              </li>
              <li>
                <a href="#steam-irons">Steam Irons</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-heading">Workshop Repairs</h3>
            <ul className="footer-list">
              <li>
                <a href="#drop-off">Drop-Off Servicing</a>
              </li>
              <li>
                <a href="#same-day">Same-Day In-Store</a>
              </li>
              <li>
                <a href="#call-out">On-Site Call-Out</a>
              </li>
              <li>
                <a href="#repairs">Track Repair Status</a>
              </li>
            </ul>
          </div>

          <div className="footer-col footer-end">
            <h3 className="footer-heading">Workshop Hours</h3>
            <ul className="footer-list footer-hours">
              <li>
                <span>Mon – Fri</span>
                <span>10:00 – 18:00</span>
              </li>
              <li>
                <span>Saturday</span>
                <span>10:00 – 14:00</span>
              </li>
              <li className="hours-closed">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {year} HarbSew Workshop &amp; Store · Built by Ahmad Safieddine</p>
          <p className="footer-policy">Repaired machines held for 15 days from completion notice</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
