export default function Toast({ message, show }) {
  return (
    <div className={`toast ${show ? 'on' : ''}`} role="status" aria-live="polite">
      {message}
    </div>
  )
}
