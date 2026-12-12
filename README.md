# Nie z tego świata (Supernatural) — aplikacja React

Projekt jest migracją strony poświęconej serialowi **Supernatural (Nie z tego świata)** ze statycznego HTML/CSS/JS do nowoczesnej aplikacji zbudowanej w **React + Vite**, z automatycznym wdrażaniem na **GitHub Pages** za pomocą **GitHub Actions**.

## Funkcjonalności

- **Przełącznik trybu jasnego i ciemnego** (`useState` + `useEffect`).
- **Interaktywna galeria bohaterów z podglądem pełnoekranowym** (obsługa kliknięcia, tła oraz klawisza `Escape`).
- **Płynne przewijanie na górę strony** ze stopki.
- **Nowa funkcjonalność: filtrowanie i wyszukiwanie postaci** według kategorii (*Wszyscy*, *Łowcy*, *Anioły*, *Rodzina*) oraz po imieniu/nazwisku aktora.
- **Nowa funkcjonalność: rozwijane opisy postaci** na kartach bohaterów.
- **Nowa funkcjonalność: interaktywny quiz wiedzy o Supernatural** z zliczaniem punktów i możliwością ponownego podejścia.
- **Responsywny design** dostosowany do ekranów komputerowych oraz mobilnych (w tym rozwijane menu na telefonach).

## Wykorzystane technologie

- React 18 i JSX
- JavaScript (ES6+)
- HTML5 i CSS3 (Flexbox, CSS Grid, Media Queries)
- Vite
- Node.js i npm
- Git i GitHub
- GitHub Actions (CI/CD)
- GitHub Pages

## Struktura komponentów

- `Navbar` – pasek nawigacji, responsywne menu mobilne oraz przełącznik motywu.
- `Hero` – sekcja powitalna z tytułem, cytatem i odnośnikiem do sekcji postaci.
- `AboutSection` – opis serialu oraz link do Supernatural Wiki.
- `CharactersSection` – wyszukiwarka, filtry kategorii i siatka kart bohaterów.
- `CharacterCard` – pojedyncza karta bohatera z rozwijanym opisem.
- `ImageModal` – pełnoekranowy podgląd wybranego zdjęcia.
- `FactsSection` – lista ciekawostek o uniwersum serialu.
- `QuizSection` – interaktywny quiz wiedzy o serialu.
- `Footer` – stopka z linkiem do GitHuba oraz przyciskiem powrotu na górę.

## Uruchomienie projektu lokalnie

1. Sklonuj repozytorium:
   ```bash
   git clone https://github.com/patrykk7/supernatural-react.git
   cd supernatural-react
   ```
2. Zainstaluj zależności:
   ```bash
   npm install
   ```
3. Uruchom serwer deweloperski:
   ```bash
   npm run dev
   ```
4. Zbuduj wersję produkcyjną:
   ```bash
   npm run build
   ```

## Linki

- **Repozytorium GitHub:** https://github.com/patrykk7/supernatural-react
- **Opublikowana strona (GitHub Pages):** https://patrykk7.github.io/supernatural-react/
