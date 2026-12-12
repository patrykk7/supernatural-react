function Footer({ githubUrl, onScrollTop }) {
  return (
    <footer>
      <p>&copy; 2026 Projekt na zaliczenie. Wszelkie prawa zastrzeżone.</p>
      <a href={githubUrl} target="_blank" rel="noopener noreferrer">
        Mój GitHub
      </a>
      <button id="scroll-top-btn" type="button" onClick={onScrollTop}>
        Do góry &uarr;
      </button>
    </footer>
  )
}

export default Footer
