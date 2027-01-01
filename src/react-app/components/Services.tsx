import { Img } from "./Img";

export function Services() {
  return (
      <section className="section mist" id="services" aria-labelledby="services-title" tabIndex={-1}>
        <div className="wrap section-stack">
          <div className="section-intro">
            <h2 id="services-title">What We Offer</h2>
            <p>Our advice is tailored, transparent, and rooted in long-term success. Whether you’re planning for retirement or protecting your family’s future, we’re here to guide every step.</p>
          </div>
          <ul className="card-grid service-grid">
            <li className="card service"><Img src="/assets/astute/8b3002713bb27a02.png" width="44" height="44" alt="" loading="lazy" /><h3>Pension Planning</h3><p>Maximise your retirement savings with expert advice tailored to your timeline and income.</p></li>
            <li className="card service"><Img src="/assets/astute/58d1168bbc9c4887.png" width="44" height="44" alt="" loading="lazy" /><h3>Inheritance Tax Planning</h3><p>Protect your legacy and pass on more to your loved ones with strategic estate planning.</p></li>
            <li className="card service"><Img src="/assets/astute/f5a516f39b01c662.png" width="44" height="44" alt="" loading="lazy" /><h3>Life Insurance</h3><p>Find the right coverage to provide peace of mind and financial security for your family.</p></li>
            <li className="card service"><Img src="/assets/astute/e7261f57bffb212b.png" width="44" height="44" alt="" loading="lazy" /><h3>Travel Insurance</h3><p>Stay protected wherever life takes you, with comprehensive and cost-effective plans.</p></li>
            <li className="card service"><Img src="/assets/astute/24ed0354322ef6b8.png" width="44" height="44" alt="" loading="lazy" /><h3>Family Wealth Guidance</h3><p>We help you take care of your family’s future with smart, long-term financial planning that fits your goals.</p></li>
            <li className="card service"><Img src="/assets/astute/14b40e6d8779ba2c.png" width="44" height="44" alt="" loading="lazy" /><h3>Investment Management</h3><p>Build your wealth with personalised investment plans, guided by experienced advisors.</p></li>
          </ul>
        </div>
      </section>
  );
}
