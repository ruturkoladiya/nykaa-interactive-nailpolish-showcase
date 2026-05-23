import { useMemo, useState } from "react";

const slides = [
  {
    name: "Mulberry Muse",
    tone: "Deep berry creme",
    price: "$24",
    description:
      "A plush berry shade with glassy depth, made for evening light and minimal jewelry.",
    hand: "./images/hands1.png",
    brush: "./images/nailbrush1.png",
    bottle: "./images/nailpaint1.png",
    cap: "./images/nailcap.png",
    bg: "#701f42",
    soft: "#f5d8e6",
    ink: "#381323",
  },
  {
    name: "Obsidian Veil",
    tone: "Graphite black gloss",
    price: "$26",
    description:
      "A mirror-dark polish for sharp styling, softened with a smoked rose editorial backdrop.",
    hand: "./images/hands2.png",
    brush: "./images/nailbrush2.png",
    bottle: "./images/nailpaint2.png",
    cap: "./images/nailcap.png",
    bg: "#252324",
    soft: "#d9d1cb",
    ink: "#161414",
  },
  {
    name: "Cocoa Satin",
    tone: "Warm neutral lacquer",
    price: "$22",
    description:
      "A refined cocoa nude that brings warmth without becoming beige or predictable.",
    hand: "./images/hands3.png",
    brush: "./images/nailbrush3.png",
    bottle: "./images/nailpaint3.png",
    cap: "./images/nailcap.png",
    bg: "#87523f",
    soft: "#efd7c9",
    ink: "#3d241d",
  },
];

const Hero = () => {
  const [current, setCurrent] = useState(0);

  const activeSlide = slides[current];
  const nextIndex = (current + 1) % slides.length;
  const previousIndex = current === 0 ? slides.length - 1 : current - 1;

  const heroStyle = useMemo(
    () => ({
      "--shade-bg": activeSlide.bg,
      "--shade-soft": activeSlide.soft,
      "--shade-ink": activeSlide.ink,
    }),
    [activeSlide]
  );

  const handlePointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty(
      "--pointer-x",
      ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3)
    );
    event.currentTarget.style.setProperty(
      "--pointer-y",
      ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3)
    );
  };

  return (
    <section
      className="hero-section"
      id="top"
      style={heroStyle}
      onPointerMove={handlePointerMove}
    >
      <div className="ambient-loader" aria-hidden="true" />

      <div className="hero-shell">
        <div className="hero-copy">
          <p className="section-kicker">Limited lacquer edit</p>
          <h1>Color that opens like a beauty ritual.</h1>
          <p className="hero-description">
            A premium interactive nail polish showcase with tactile shade
            switching, a smoother cap reveal, and editorial product storytelling.
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#shades">
              Shop the edit
            </a>
            <a className="ghost-button" href="#finish">
              See finish
            </a>
          </div>
          <dl className="hero-metrics" aria-label="Product highlights">
            <div>
              <dt>03</dt>
              <dd>curated shades</dd>
            </div>
            <div>
              <dt>10x</dt>
              <dd>gloss effect</dd>
            </div>
            <div>
              <dt>24h</dt>
              <dd>wear story</dd>
            </div>
          </dl>
        </div>

        <div className="visual-stage" id="shades">
          <div className="hand-panel" aria-live="polite">
            <img
              key={activeSlide.hand}
              src={activeSlide.hand}
              alt={`Manicured hand wearing ${activeSlide.name}`}
              className="hand-img"
              loading="eager"
            />
            <div className="shade-caption">
              <span>{activeSlide.tone}</span>
              <strong>{activeSlide.name}</strong>
            </div>
          </div>

          <div className="product-card" id="finish">
            <div className="product-orbit" aria-hidden="true" />
            <div className="product" tabIndex="0" aria-label="Hover or focus to open the polish cap">
              <img
                src={activeSlide.brush}
                className="brush"
                alt=""
                aria-hidden="true"
              />
              <img
                src={activeSlide.bottle}
                className="bottle"
                alt={`${activeSlide.name} nail polish bottle`}
              />
              <img
                src={activeSlide.cap}
                className="cap"
                alt=""
                aria-hidden="true"
              />
            </div>
            <div className="product-info">
              <p>{activeSlide.name}</p>
              <h2>{activeSlide.description}</h2>
              <span>{activeSlide.price}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="shade-controls" aria-label="Shade carousel controls">
        <button
          className="arrow"
          type="button"
          onClick={() => setCurrent(previousIndex)}
          aria-label={`Show ${slides[previousIndex].name}`}
        >
          <span aria-hidden="true">&larr;</span>
        </button>

        <div className="shade-track" role="tablist" aria-label="Choose a nail polish shade">
          {slides.map((slide, index) => (
            <button
              className={`shade-pill ${index === current ? "is-active" : ""}`}
              type="button"
              key={slide.name}
              onClick={() => setCurrent(index)}
              role="tab"
              aria-selected={index === current}
              aria-label={`Select ${slide.name}`}
            >
              <span style={{ backgroundColor: slide.bg }} aria-hidden="true" />
              <span>{slide.name}</span>
            </button>
          ))}
        </div>

        <button
          className="arrow"
          type="button"
          onClick={() => setCurrent(nextIndex)}
          aria-label={`Show ${slides[nextIndex].name}`}
        >
          <span aria-hidden="true">&rarr;</span>
        </button>
      </div>
    </section>
  );
};

export default Hero;
