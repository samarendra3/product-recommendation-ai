import botImg from './assets/bot.png';
import { useEffect, useRef, useState } from 'react';
import { PRODUCTS, reply } from './bot';
import { FeedbackModal, Message, Stars } from './Parts';

export default function Chat({ chat, setChat, save }) {
  const [input, setInput] = useState('');
  const [disliked, setDisliked] = useState(null);
  const [ending, setEnding] = useState(false);
  const [note, setNote] = useState('');
  const end = useRef(null);
  const count = chat.messages.length;
  useEffect(() => { if (count) end.current?.scrollIntoView({ block: 'nearest' }); }, [count, ending]);

  const send = (text) => {
    if (!text.trim()) return;
    const { product, replies } = reply(text, chat.product);
    const now = new Date();
    const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const make = (from, t) => ({ id: crypto.randomUUID(), from, text: t, time });
    setChat((c) => ({ ...c, product, date: now.toISOString(),
      messages: [...c.messages, make('user', text.trim()), ...replies.map((r) => make('bot', r))] }));
    setInput('');
  };
  const patch = (id, change) => setChat((c) => ({ ...c,
    messages: c.messages.map((m) => (m.id === id ? { ...m, ...change } : m)) }));

  return (
    <>
      <div className="scroll">
        {!count && (
          <div className="welcome">
            <h2>Hi, Please tell me what you want?</h2>
            <img className="avatar big" src={botImg} alt="" />
            <div className="cards">
              {PRODUCTS.slice(0, 4).map((p) => (
                <button type="button" key={p} onClick={() => send(p)}>
                  <strong>{p}</strong><small>Get immediate AI generated response</small>
                </button>
              ))}
            </div>
          </div>
        )}
        {chat.messages.map((m) => (
          <Message key={m.id} msg={m} onChange={(c) => patch(m.id, c)} onDislike={() => setDisliked(m)} />
        ))}
        {ending && (
          <form className="ending" onSubmit={(e) => { e.preventDefault(); setEnding(false); }}>
            <strong>Conversation saved. How was it?</strong>
            <Stars label="Overall rating" value={chat.rating} onChange={(rating) => setChat((c) => ({ ...c, rating }))} />
            <textarea aria-label="Overall feedback" placeholder="Your feedback" value={chat.feedback || ''}
              onChange={(e) => setChat((c) => ({ ...c, feedback: e.target.value }))} />
            <button type="submit" className="primary">Submit feedback</button>
          </form>
        )}
        <div ref={end} />
      </div>
      <form className="composer" onSubmit={(e) => { e.preventDefault(); send(input); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)}
          placeholder="Please tell me about your query!" aria-label="Your query" />
        <button type="submit" className="primary">Ask</button>
        
          <button type={count ? 'submit' : 'button'} disabled={!count}
          onClick={(e) => { e.preventDefault(); save(); setEnding(true); setNote('Saved'); }}>Save</button>
      </form>
      <span className="sr" role="status">{note}</span>
      {disliked && (
        <FeedbackModal onClose={() => setDisliked(null)}
          onSubmit={(comment) => { patch(disliked.id, { comment }); setDisliked(null); }} />
      )}
    </>
  );
}
