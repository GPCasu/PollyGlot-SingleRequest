
import { useState } from 'react'
import InputView from './components/InputView.jsx'
import ResultView from './components/ResultView.jsx'

export default function App() {


const [view, setView] = useState('input')
const [originalText, setOriginalText] = useState('')
const [translation, setTranslation] = useState('')
const [error, setError] = useState('')

async function handleTranslate(text, language) {
   setError('')
  try {
    const res = await fetch('/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, language })
    })
    if (!res.ok) throw new Error('Server error')
    const data = await res.json()
    setOriginalText(text)
    setTranslation(data.translation)
    setView('result')
  } catch (err) {
    setError('Something went wrong. Try again.')
  }
}  


function handleStartOver() {
  setOriginalText('')
  setTranslation('')
  setView('input')
}


  return (
    <div>
      <header className="header">
        <div className="header-logo">PollyGlot</div>
        <div className="header-subtitle">Perfect Translation Every Time</div>
      </header>

      {view === 'input'
  ? <InputView onTranslate={handleTranslate} error={error} />
  : <ResultView originalText={originalText} translation={translation} onStartOver={handleStartOver} />
}
    </div>
  )
}