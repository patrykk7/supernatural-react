import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import AboutSection from './components/AboutSection'
import CharactersSection from './components/CharactersSection'
import FactsSection from './components/FactsSection'
import QuizSection from './components/QuizSection'
import Footer from './components/Footer'
import ImageModal from './components/ImageModal'
import { CHARACTERS, FACTS, QUIZ_QUESTIONS } from './data/supernaturalData'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)

  useEffect(() => {
    document.body.classList.toggle('dark', darkMode)
  }, [darkMode])

  const handleToggleTheme = () => {
    setDarkMode((prev) => !prev)
  }

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }

  return (
    <>
      <Navbar darkMode={darkMode} onToggleTheme={handleToggleTheme} />

      <main>
        <Hero
          title="Nie z tego świata"
          tagline='"Saving people, hunting things, the family business."'
          ctaText="Poznaj łowców"
          ctaHref="#postacie"
        />

        <AboutSection wikiUrl="https://supernatural.fandom.com/wiki/Supernatural_Wiki" />

        <CharactersSection
          characters={CHARACTERS}
          onSelectImage={setSelectedImage}
        />

        <FactsSection facts={FACTS} />

        <QuizSection questions={QUIZ_QUESTIONS} />

        <ImageModal
          image={selectedImage}
          onClose={() => setSelectedImage(null)}
        />
      </main>

      <Footer
        githubUrl="https://github.com/patrykk7"
        onScrollTop={handleScrollTop}
      />
    </>
  )
}

export default App
