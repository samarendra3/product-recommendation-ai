import newChat from './assets/newchat.png';
import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, Route, Routes, useNavigate } from 'react-router-dom';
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
  const navigate = useNavigate();
  useEffect(() => { document.documentElement.dataset.theme = theme; }, [theme]);
  // keep an already saved conversation up to date with later feedback
  useEffect(() => {
    setSaved((list) => (list.some((x) => x.id === chat.id) ? upsert(list, chat) : list));
  }, [chat, setSaved]);

  const save = () => chat.messages.length && setSaved((list) => upsert(list, chat));
  const restart = () => { save(); setChat(fresh()); setMenu(false); navigate('/'); };

  return (
    <div className="layout">
      <aside className={menu ? 'open' : ''}>
        <button type="button" className="close" onClick={() => setMenu(false)}>Close ✕</button>
        <button type="button" className="new" onClick={restart}><img src={newChat} alt="" width="32" /> <span>Want new suggestion?</span></button>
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
