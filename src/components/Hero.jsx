function Hero({ title, tagline, ctaText, ctaHref }) {
  return (
    <section id="hero" className="hero">
      <div className="hero-content container">
        <h1>{title}</h1>
        <p className="tagline">{tagline}</p>
        <a href={ctaHref} className="heroes-btn">
          {ctaText}
        </a>
      </div>
    </section>
  )
}

export default Hero
