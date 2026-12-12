function AboutSection({ wikiUrl }) {
  return (
    <section id="o-serialu" className="section">
      <div className="container">
        <h2>O czym jest serial?</h2>
        <p>
          <strong>Supernatural</strong> to kultowy amerykański serial fantasy,
          emitowany w latach 2005–2020. Opowiada historię dwóch braci – Sama i
          Deana Winchesterów – którzy w swojej czarnej Chevrolet Impali z 1967
          roku przemierzają wzdłuż i wszerz Stany Zjednoczone w poszukiwaniu sił
          nieczystych. Polują na demony, duchy, wampiry oraz inne mityczne
          potwory. Nieraz popadają w tarapaty, ale zawsze wspólnymi siłami dają
          im radę. Show stworzył Eric Kripke. Pierwszy sezon miał swoją premierę
          13 września 2005 roku, a ostatni odcinek wyemitowano 19 listopada 2020
          roku.
        </p>
        <a
          href={wikiUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="wiki-link"
        >
          Więcej informacji znajdziesz tutaj &rarr;
        </a>
      </div>
    </section>
  )
}

export default AboutSection
