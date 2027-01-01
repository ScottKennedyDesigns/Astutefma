import { Img } from "./Img";

export function AstuteAngle() {
  return (
      <section className="section" id="astute-angle" aria-labelledby="angle-title" tabIndex={-1}>
        <div className="wrap section-stack">
          <div className="section-intro">
            <h2 id="angle-title">Astute Angle</h2>
            <p>Check out our latest insights, stories, and strategies—delivered with clarity, confidence, and the unique Astute perspective. Whether you’re looking for expert tips, industry trends, or thoughtful commentary, our blog is your go-to source for smarter financial thinking.</p>
          </div>
          <div className="card-grid articles">
            <article className="card article">
              <Img className="article-image" src="/assets/astute/50c2f497b3f7ceb3.png" width="1536" height="1024" alt="A man working at a laptop during lockdown" loading="lazy" decoding="async" />
              <div className="article-copy">
                <time dateTime="2020-04-28">28 April 2020</time>
                <h3 id="article-lockdown">Bored In Lockdown!, Why Not Organise Your Finances?</h3>
                <p>After we have re-decorated our houses, spruced up the garden and exhausted our streaming options on Netflix &amp; Amazon Prime.…</p>
                <a href="https://www.astutefma.com/bored-in-lockdown-why-not-organise-your-finances/" aria-labelledby="link-lockdown article-lockdown" id="link-lockdown">Read article <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className="card article">
              <Img className="article-image" src="/assets/astute/6ea08f3ac255224f.png" width="1920" height="1080" alt="" loading="lazy" decoding="async" />
              <div className="article-copy">
                <time dateTime="2019-11-06">6 November 2019</time>
                <h3 id="article-election">2019 UK General Election</h3>
                <p>The 2019 UK election has been announced for December 12 and is likely to be the biggest talking point.</p>
                <a href="https://www.astutefma.com/2019-uk-general-election/" aria-labelledby="link-election article-election" id="link-election">Read article <span aria-hidden="true">→</span></a>
              </div>
            </article>
            <article className="card article">
              <Img className="article-image" src="/assets/astute/684dc251727ca2c7.png" width="1920" height="1080" alt="" loading="lazy" decoding="async" />
              <div className="article-copy">
                <time dateTime="2019-10-18">18 October 2019</time>
                <h3 id="article-property">Non-UK domiciled and owning UK property?</h3>
                <p>Life Insurance is the perfect solution. Property investment in the UK remains an attractive investment opportunity.</p>
                <a href="https://www.astutefma.com/non-uk-domiciled-and-owning-uk-property/" aria-labelledby="link-property article-property" id="link-property">Read article <span aria-hidden="true">→</span></a>
              </div>
            </article>
          </div>
          <a className="button centered" href="https://www.astutefma.com/astute-angle/">Learn More <Img src="/assets/astute/ea825327e961b244.svg" width="18" height="18" alt="" /></a>
        </div>
      </section>
  );
}
