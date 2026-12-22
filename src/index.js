import newChat from './assets/newchat.png';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Chat from './Chat';
import History from './History';
import useStored from './useStored';
import './styles.css';

const fresh = () => ({ id: crypto.randomUUID(), date: new Date().toISOString(), product: null, messages: [], rating: 0, feedback: '' });
const upsert = (list, c) => (list.some((x) => x.id === c.id) ? list.map((x) => (x.id === c.id ? c : x)) : [c, ...list]);

function App() {
  const [chat, setChat] = useStored('currentChat', fresh());
  const [saved, setSaved] = useStored('conversations', []);
  const [theme, setTheme] = useStored('theme', 'light');
  const [menu, setMenu] = useState(false);
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  // save the conversation automatically as it changes
  useEffect(() => {
    setSaved((list) => (chat.messages.length ? upsert(list, chat) : list));
  }, [chat, setSaved]);

  const save = () => chat.messages.length && setSaved((list) => upsert(list, chat));
  const restart = () => { save(); setChat(fresh()); setMenu(false); };

  return (
    <div className="layout">
      <aside className={menu ? 'open' : ''}>
        <button type="button" className="close" onClick={() => setMenu(false)}>Close ✕</button>
        <Link to="/" className="new" onClick={restart}><img src={newChat} alt="" width="32" /> <span>Want new suggestion?</span></Link>
        <Link to="/history" onClick={() => setMenu(false)}>Previous Suggestions</Link>
      </aside>
      <main>
        <header className="top">
          <button type="button" className="menu" aria-label="Open menu" onClick={() => setMenu(true)}>☰</button>
          <h1>Product Recommendation AI</h1>
          <button type="button" aria-label="Toggle theme" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            {theme === 'light' ? 'Light' : 'Dark'} ◐
          </button>
        </header>
        <Routes>
          <Route path="/history" element={<History saved={saved} />} />
          <Route path="*" element={<Chat key={chat.id} chat={chat} setChat={setChat} save={save} />} />
        </Routes>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>);
