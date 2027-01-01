import { Img } from "./Img";
import { useMenu } from "../useMenu";

export function Header() {
  const { compact, open, expanded, button, nav, toggle, follow } = useMenu();
  return (
<header className="site-header mist">
      <div className="wrap header-bar">
        <a className="brand" href="#top" aria-label="Astute home">
          <Img src="/assets/astute/3e4c49512a8892e8.png" width="200" height="48" alt="Astute Financial Management Associates" />
        </a>
        <button className="menu-toggle" type="button" aria-expanded={expanded} aria-controls="primary-nav" aria-label={expanded ? "Close menu" : "Open menu"} hidden={!compact} ref={button} onClick={toggle}>
          <Img src="/assets/astute/941dca47e3b52ccf.svg" width="24" height="24" alt="" />
        </button>
        <nav id="primary-nav" className="primary-nav" aria-label="Primary" hidden={compact && !open} ref={nav} onClick={follow}>
          <ul>
            <li><a href="#who_we_are">Who We Are</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#client_stories">Client Stories</a></li>
            <li><a href="#astute-angle">Astute Angle</a></li>
            <li><a href="#get_in_touch">Get in Touch</a></li>
          </ul>
        </nav>
        <a className="button header-contact" href="mailto:info@astutefma.com">Contact Us <Img src="/assets/astute/ea825327e961b244.svg" width="18" height="18" alt="" /></a>
      </div>
    </header>
  );
}
