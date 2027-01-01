import { useEffect } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { AstuteAngle } from "./components/AstuteAngle";
import { ClientStories } from "./components/ClientStories";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  // The sections render after page load, so apply any #anchor in the URL here.
  useEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to main content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Services />
        <AstuteAngle />
        <ClientStories />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
