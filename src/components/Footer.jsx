
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-brand">
            <a href="#" className="logo">
              <span className="logo-text">MetricScale</span>
              <span className="logo-accent">.</span>
            </a>
            <p className="footer-tagline">
              Small Creators. Real Influence. Scalable Brand Growth.
            </p>
          </div>
          
          <div className="footer-links">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} MetricScale Media. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
