import Hero from "./components/Hero";
import Navbar from "./components/Navbar";

const shadeStories = [
  {
    title: "High-gloss payoff",
    text: "A wet-look finish with layered depth, built for close-up product photography and everyday wear.",
  },
  {
    title: "Curated shade ritual",
    text: "Each color switches the full composition, so the hand image, polish, copy, and accents feel synchronized.",
  },
  {
    title: "Motion with restraint",
    text: "Hover and focus interactions keep the signature cap reveal while avoiding visual noise.",
  },
];

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <section className="story-section" aria-labelledby="story-title">
          <div className="section-kicker">Formula notes</div>
          <div className="story-heading">
            <h2 id="story-title">A more original beauty commerce narrative.</h2>
            <p>
              The page now moves beyond a direct split-screen reference into a
              softer, premium product ritual with editorial spacing, stronger
              hierarchy, and clear shopping cues.
            </p>
          </div>
          <div className="story-grid">
            {shadeStories.map((item) => (
              <article className="story-card reveal-card" key={item.title}>
                <span aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}

export default App;
