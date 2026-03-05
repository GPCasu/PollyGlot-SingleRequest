export default function ResultView({ originalText, translation, onStartOver }) {
  return (
    <div className="card">
      <p className="section-label">Original text 👇</p>
      <div className="text-display">{originalText}</div>

      <div className="divider" />

      <p className="section-label">Your translation 👇</p>
      <div className="text-display">{translation}</div>

      <button className="btn" onClick={onStartOver}>
        Start Over
      </button>
    </div>
  )
}
