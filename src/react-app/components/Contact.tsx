import { Img } from "./Img";

export function Contact() {
  return (
      <section className="section" id="get_in_touch" aria-labelledby="contact-title" tabIndex={-1}>
        <div className="wrap contact mist">
          <Img className="contact-image" src="/assets/astute/1ab696a33747ded4.png" width="1282" height="1104" alt="" loading="lazy" decoding="async" />
          <div className="contact-copy">
            <h2 id="contact-title">Let’s Talk About <span>Your Future</span></h2>
            <p>Whether you’re saving for retirement, growing your wealth, or protecting your family — we’re here to help.</p>
            <a className="button" href="mailto:info@astutefma.com">Contact Us <Img src="/assets/astute/ea825327e961b244.svg" width="18" height="18" alt="" /></a>
          </div>
        </div>
      </section>
  );
}
