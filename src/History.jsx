import { useState } from 'react';
import { Message, Stars } from './Parts';

export default function History({ saved }) {
  const [filter, setFilter] = useState('all');
  const list = saved.filter((c) => filter === 'all' || c.rating === Number(filter));
  const day = (d) => (new Date(d).toDateString() === new Date().toDateString()
    ? "Today's chats" : new Date(d).toLocaleDateString());
  return (
    <div className="scroll history">
      <h2>Previous Suggestions</h2>
      <label>Filter by rating{' '}
        <select value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">All Ratings</option>
          {[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n} Star</option>)}
        </select>
      </label>
      {!list.length && <p>No saved conversations {filter === 'all' ? 'yet' : 'with this rating'}.</p>}
      {list.map((c) => (
        <section key={c.id}>
          <h3>{day(c.date)}</h3>
          {c.messages.map((m) => <Message key={m.id} msg={m} />)}
          {c.rating > 0 && <div>Overall rating: {c.rating}/5 <Stars label="Overall rating" value={c.rating} /></div>}
          {c.feedback && <p>Overall feedback: {c.feedback}</p>}
        </section>
      ))}
    </div>
  );
}
