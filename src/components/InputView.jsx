import { useState } from 'react'

export default function InputView({ onTranslate, error }) {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('French')

  return (
    <div className="card">
      <p className="section-label">Text to translate 👇</p>
       <textarea
      value={text}
      onChange={(e) => setText(e.target.value)}
      placeholder="Enter text..."
    />
    <div className="divider" />

<p className="section-label">Select language 👇</p>
<div className="radio-group">
  <label className="radio-label">
    <input
      type="radio"
      name="language"
      value="French"
      checked={language === 'French'}
      onChange={() => setLanguage('French')}
    />
    French 🇫🇷
  </label>

  <label className="radio-label">
    <input
      type="radio"
      name="language"
      value="Spanish"
      checked={language === 'Spanish'}
      onChange={() => setLanguage('Spanish')}
    />
    Spanish 🇪🇸
  </label>

  <label className="radio-label">
    <input
      type="radio"
      name="language"
      value="Japanese"
      checked={language === 'Japanese'}
      onChange={() => setLanguage('Japanese')}
    />
    Japanese 🇯🇵
  </label>
</div>
<button className="btn" onClick={() => {
  if (text.trim()) {
    onTranslate(text, language)
  }
}}>
  Translate
</button>
{error && <p style={{ color: 'red', marginTop: '12px', textAlign: 'center' }}>{error}</p>}

  </div>
   

  )
}
