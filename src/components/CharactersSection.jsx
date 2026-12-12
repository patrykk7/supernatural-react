import { useState } from 'react'
import CharacterCard from './CharacterCard'

const CATEGORIES = ['Wszyscy', 'Łowcy', 'Anioły', 'Rodzina']

function CharactersSection({ characters, onSelectImage }) {
  const [selectedCategory, setSelectedCategory] = useState('Wszyscy')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredCharacters = characters.filter((character) => {
    const matchesCategory =
      selectedCategory === 'Wszyscy' ||
      character.category === selectedCategory
    const query = searchQuery.trim().toLowerCase()
    const matchesSearch =
      query === '' ||
      character.name.toLowerCase().includes(query) ||
      character.actor.toLowerCase().includes(query)

    return matchesCategory && matchesSearch
  })

  return (
    <section id="postacie" className="postacie">
      <div className="container">
        <h2>Kluczowe postacie</h2>

        <div className="filter-controls">
          <div className="category-buttons" role="group" aria-label="Filtruj według kategorii">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                className={selectedCategory === category ? 'active' : ''}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            type="text"
            className="search-input"
            placeholder="Szukaj bohatera lub aktora..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Szukaj bohatera lub aktora"
          />
        </div>

        {filteredCharacters.length > 0 ? (
          <div className="cards-grid">
            {filteredCharacters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onSelectImage={onSelectImage}
              />
            ))}
          </div>
        ) : (
          <p className="empty-state">
            Nie znaleziono postaci spełniających podane kryteria.
          </p>
        )}
      </div>
    </section>
  )
}

export default CharactersSection
