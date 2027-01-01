import { Img } from "./Img";

export function Footer() {
  return (
<footer className="site-footer">
      <div className="wrap footer-stack">
        <div className="footer-grid">
          <div className="footer-about">
            <a className="brand footer-brand" href="#top" aria-label="Astute home"><Img src="/assets/astute/5914a55178f72827.png" width="241" height="60" alt="Astute Financial Management Associates" loading="lazy" /></a>
            <p>Astute Financial Management Associates<br />Your financial journey deserves a partner you can trust. We offer expert, one-on-one advice built around your life goals — from growing wealth and protecting your family to leaving a lasting legacy.</p>
          </div>
          <nav aria-label="Footer">
            <h2>Menu</h2>
            <ul>
              <li><a href="#who_we_are">Who We Are</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#client_stories">Client Stories</a></li>
              <li><a href="#astute-angle">Astute Angle</a></li>
              <li><a href="#get_in_touch">Get in Touch</a></li>
            </ul>
          </nav>
          <div className="footer-contact">
            <h2>Contact Us</h2>
            <p>Have questions or ready to start planning your financial future? Reach out today for a confidential consultation.</p>
            <a href="tel:+905338457296">Call us directly at +90 533 845 7296</a>
          </div>
        </div>
        <p className="copyright">© Astute Independent Financial Management Associates LTD. All rights reserved.</p>
      </div>
    </footer>
  );
}
