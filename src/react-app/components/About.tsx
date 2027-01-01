import { Img } from "./Img";

export function About() {
  return (
      <section className="section about" id="who_we_are" aria-labelledby="about-title" tabIndex={-1}>
        <div className="wrap split">
          <div className="about-copy">
            <h2 id="about-title">Trusted financial advice for life's big decisions.</h2>
            <p>From retirement planning to protecting your family’s future, we help individuals and families across the UK achieve financial clarity.</p>
            <ul className="benefits">
              <li><Img src="/assets/astute/6be5f581253b18a0.svg" width="20" height="20" alt="" />Tailored investment strategies</li>
              <li><Img src="/assets/astute/6be5f581253b18a0.svg" width="20" height="20" alt="" />Holistic retirement planning</li>
              <li><Img src="/assets/astute/6be5f581253b18a0.svg" width="20" height="20" alt="" />Transparent, fee-based advising</li>
              <li><Img src="/assets/astute/6be5f581253b18a0.svg" width="20" height="20" alt="" />Trusted by professionals nationwide</li>
            </ul>
          </div>
          <figure className="about-photo">
            <Img className="feature-image" src="/assets/astute/a490f3dc091480d9.png" width="769" height="618" loading="lazy" decoding="async" alt="People meeting with financial advisers" />
            <figcaption className="caption mist">“Planning today, securing tomorrow — for you and your loved ones.”</figcaption>
          </figure>
        </div>
      </section>
  );
}
