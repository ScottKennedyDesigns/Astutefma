import { Img } from "./Img";

export function Hero() {
  return (
      <section className="hero mist" aria-labelledby="hero-title">
        <div className="wrap split">
          <div className="hero-copy">
            <h1 id="hero-title">We secure your<br />financial future.</h1>
            <p>Tailored advice for pensions, investments, insurance, and long-term wealth strategies — all built around your goals. Whether you’re planning for retirement, growing your wealth, or protecting your family, we provide expert, jargon-free guidance with clarity and care. Let’s build your financial confidence, step by step.</p>
            <a className="button" href="mailto:info@astutefma.com">Contact Us <Img src="/assets/astute/ea825327e961b244.svg" width="18" height="18" alt="" /></a>
          </div>
          <figure>
            <Img className="feature-image" src="/assets/astute/670ec105aec2845d.png" width="772" height="639" fetchPriority="high" decoding="async" alt="Two families spending time together across generations" />
            <figcaption className="caption hero-caption">
              <Img src="/assets/astute/58a07252e54b811a.svg" width="18" height="18" alt="" />
              Guiding generations with trusted financial care.
            </figcaption>
          </figure>
        </div>
      </section>
  );
}
