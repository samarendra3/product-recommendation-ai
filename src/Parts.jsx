import botImg from './assets/bot.png';
import person from './assets/person.png';
import { useState } from 'react';

export function Stars({ value = 0, onChange, label }) {
  return (
    <div className="stars" role="group" aria-label={label}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button type="button" key={n} disabled={!onChange} aria-label={`${n} star`}
          aria-pressed={n <= value} onClick={() => onChange(n)}>{n <= value ? '★' : '☆'}</button>
      ))}
    </div>
  );
}

export function Message({ msg, onChange, onDislike }) {
  const bot = msg.from === 'bot';
  return (
    <article className={`message ${msg.from}`}>
      <img className="avatar" src={bot ? botImg : person} alt="" />
      <div>
        <strong>{bot ? 'Product Recommendation AI' : 'You'}</strong>
        <p>{msg.text}</p>
        <small>{msg.time}</small>
        {bot && onChange && (
          <span className="thumbs">
            <button type="button" aria-label="Thumbs up" aria-pressed={msg.vote === 'up'}
              onClick={() => onChange({ vote: 'up', comment: '' })}>👍</button>
            <button type="button" aria-label="Thumbs down" aria-pressed={msg.vote === 'down'}
              onClick={() => { onChange({ vote: 'down', rating: 0 }); onDislike(); }}>👎</button>
          </span>
        )}
        {msg.vote === 'up' && (
          <div>Rate this response:
            <Stars label="Response rating" value={msg.rating} onChange={onChange && ((rating) => onChange({ rating }))} />
          </div>
        )}
        {msg.comment && <p><em>Feedback: {msg.comment}</em></p>}
      </div>
    </article>
  );
}

export function FeedbackModal({ initial = '', onSubmit, onClose }) {
  const [text, setText] = useState(initial);
  return (
    <div className="overlay" onKeyDown={(e) => e.key === 'Escape' && onClose()}>
      <form className="modal" role="dialog" aria-modal="true" aria-labelledby="fb-title"
        onSubmit={(e) => { e.preventDefault(); onSubmit(text.trim()); }}>
        <header><h2 id="fb-title">Provide Additional Feedback</h2>
          <button type="button" aria-label="Close" onClick={onClose}>✕</button></header>
        <textarea rows="5" autoFocus aria-label="Additional feedback" value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit" className="primary">Submit</button>
      </form>
    </div>
  );
}
