import { useEffect } from 'react'

function ImageModal({ image, onClose }) {
  useEffect(() => {
    if (!image) return

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [image, onClose])

  if (!image) return null

  return (
    <div
      className="image-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Powiększone zdjęcie: ${image.name}`}
      onClick={onClose}
    >
      <button
        type="button"
        id="close-btn"
        className="close-btn active"
        aria-label="Zamknij podgląd zdjęcia"
        onClick={onClose}
      >
        &times;
      </button>
      <img
        src={image.src}
        alt={image.alt}
        className="fullscreen-image"
        onClick={(e) => e.stopPropagation()}
      />
    </div>
  )
}

export default ImageModal
