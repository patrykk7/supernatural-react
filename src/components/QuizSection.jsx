import { useState } from 'react'

function QuizSection({ questions }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)
  const [isFinished, setIsFinished] = useState(false)

  const currentQuestion = questions[currentIndex]

  const handleSelectOption = (optionIndex) => {
    if (selectedOption !== null) return

    setSelectedOption(optionIndex)
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1)
      setSelectedOption(null)
    } else {
      setIsFinished(true)
    }
  }

  const handleRestart = () => {
    setCurrentIndex(0)
    setSelectedOption(null)
    setScore(0)
    setIsFinished(false)
  }

  return (
    <section id="quiz" className="section">
      <div className="container">
        <h2>Quiz wiedzy o Supernatural</h2>

        <div className="quiz-box">
          {isFinished ? (
            <div className="quiz-result">
              <p className="quiz-score">
                Twój wynik: <strong>{score}</strong> / {questions.length}
              </p>
              <p className="quiz-feedback">
                {score === questions.length
                  ? 'Perfekcyjnie! Jesteś prawdziwym łowcą!'
                  : score >= 3
                    ? 'Świetny wynik! Dobrze znasz uniwersum braci Winchesterów.'
                    : 'Czas na powtórkę maratonu z Impalą!'}
              </p>
              <button type="button" onClick={handleRestart}>
                Zagraj ponownie
              </button>
            </div>
          ) : (
            <>
              <p className="quiz-progress">
                Pytanie {currentIndex + 1} z {questions.length}
              </p>
              <h3 className="quiz-question">{currentQuestion.question}</h3>

              <div className="quiz-options">
                {currentQuestion.options.map((option, idx) => {
                  let optionClass = 'quiz-option'
                  if (selectedOption !== null) {
                    if (idx === currentQuestion.correctIndex) {
                      optionClass += ' correct'
                    } else if (idx === selectedOption) {
                      optionClass += ' wrong'
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      className={optionClass}
                      disabled={selectedOption !== null}
                      onClick={() => handleSelectOption(idx)}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>

              {selectedOption !== null && (
                <div className="quiz-next">
                  <button type="button" onClick={handleNext}>
                    {currentIndex + 1 < questions.length
                      ? 'Następne pytanie'
                      : 'Zobacz wynik'}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  )
}

export default QuizSection
