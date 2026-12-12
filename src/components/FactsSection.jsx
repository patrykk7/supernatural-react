function FactsSection({ facts }) {
  return (
    <section id="ciekawostki" className="section">
      <div className="container">
        <h2>Fakty o uniwersum</h2>
        <ul className="fact-list">
          {facts.map((fact) => (
            <li key={fact.id}>
              <strong>{fact.title}:</strong> {fact.text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default FactsSection
