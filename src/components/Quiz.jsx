import { useState } from 'react'
import { CheckCircle2, XCircle, RotateCcw } from 'lucide-react'

export default function Quiz({ questions }) {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [answered, setAnswered] = useState(false)

  const handleAnswer = (answerIndex) => {
    if (answered) return
    
    setSelectedAnswer(answerIndex)
    setAnswered(true)
    
    if (answerIndex === questions[currentQuestion].correctAnswer) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setAnswered(false)
    } else {
      setShowResult(true)
    }
  }

  const resetQuiz = () => {
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setAnswered(false)
  }

  if (!questions || questions.length === 0) {
    return <div className="text-center text-gray-500">No questions available</div>
  }

  if (showResult) {
    const percentage = (score / questions.length) * 100
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 text-center border border-gray-200 dark:border-gray-700">
        <h3 className="text-2xl font-bold mb-4">Quiz Complete!</h3>
        <div className="text-5xl font-bold mb-4 text-primary-600">
          {percentage.toFixed(0)}%
        </div>
        <p className="text-lg mb-6">
          You scored {score} out of {questions.length}
        </p>
        <button onClick={resetQuiz} className="btn-primary flex items-center gap-2 mx-auto">
          <RotateCcw className="w-4 h-4" />
          Retake Quiz
        </button>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-gray-500">
          Question {currentQuestion + 1} of {questions.length}
        </span>
        <span className="text-sm font-medium text-primary-600">
          Score: {score}
        </span>
      </div>

      <h3 className="text-xl font-semibold mb-6">{question.question}</h3>

      <div className="space-y-3 mb-6">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index
          const isCorrect = index === question.correctAnswer
          const showCorrect = answered && isCorrect
          const showIncorrect = answered && isSelected && !isCorrect

          return (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              disabled={answered}
              className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                showCorrect
                  ? 'border-green-500 bg-green-50 dark:bg-green-900/20'
                  : showIncorrect
                  ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                  : isSelected
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300'
              } ${answered ? 'cursor-default' : 'cursor-pointer'}`}
            >
              <div className="flex items-center justify-between">
                <span>{option}</span>
                {showCorrect && <CheckCircle2 className="w-5 h-5 text-green-600" />}
                {showIncorrect && <XCircle className="w-5 h-5 text-red-600" />}
              </div>
            </button>
          )
        })}
      </div>

      {answered && (
        <div className="mb-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-gray-700 dark:text-gray-300">{question.explanation}</p>
        </div>
      )}

      {answered && (
        <button onClick={nextQuestion} className="btn-primary w-full">
          {currentQuestion < questions.length - 1 ? 'Next Question' : 'See Results'}
        </button>
      )}
    </div>
  )
}
