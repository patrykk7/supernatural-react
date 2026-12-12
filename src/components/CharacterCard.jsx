import { useState } from 'react'

function CharacterCard({ character, onSelectImage }) {
  const [showBio, setShowBio] = useState(false)
  const imageSrc = `${import.meta.env.BASE_URL}${character.image}`

  return (
    <article className="card">
      <img
        src={imageSrc}
        alt={character.alt}
        onClick={() =>
          onSelectImage({
            src: imageSrc,
            alt: character.alt,
            name: character.name,
          })
        }
        title="Kliknij, aby powiększyć zdjęcie"
      />
      <div className="card-body">
        <span className="card-badge">{character.category}</span>
        <h3>{character.name}</h3>
        <p className="card-actor">{character.actor}</p>

        {showBio && <p className="card-description">{character.description}</p>}

        <button
          type="button"
          className="card-details-btn"
          onClick={() => setShowBio((prev) => !prev)}
        >
          {showBio ? 'Ukryj opis' : 'Więcej o postaci'}
        </button>
      </div>
    </article>
  )
}

export default CharacterCard
