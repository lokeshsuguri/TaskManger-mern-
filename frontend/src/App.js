import React, {useState, useEffect} from 'react';
import Login from './pages/Login';
import Register from './pages/Register';
import Tasks from './pages/Tasks';
import AdminUsers from './pages/AdminUsers';
import StatsWidget from './pages/StatsWidget';
import { setAuth } from './api';

function App(){
  const [user, setUser] = useState(JSON.parse(localStorage.getItem('user')||'null'));
  useEffect(()=>{ setAuth(localStorage.getItem('token')); },[]);
  function handleLogin(token, user){
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    setAuth(token);
    setUser(user);
  }
  function handleLogout(){
    localStorage.removeItem('token'); localStorage.removeItem('user'); setAuth(null); setUser(null);
  }
  return (
    <div className="app-shell">
      <header className="topbar">
        <h1>MERN Task Manager</h1>
        <div>
          {user ? (
            <div className="user-row">
              <span>{user.name} ({user.role})</span>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </div>
          ) : null}
        </div>
      </header>
      <main className="container">
        {!user ? (
          <div className="auth-column">
            <Login onLogin={handleLogin}/>
            <Register onLogin={handleLogin}/>
          </div>
        ) : (
          <div className="grid">
            <div className="main-col"><Tasks user={user} /></div>
            <aside className="side-col">
              <StatsWidget />
              {user.role === 'admin' && <AdminUsers />}
            </aside>
          </div>
        )}
      </main>
      <footer className="footer">Built for take-home: polished UI, tasks, pagination, filters, admin</footer>
    </div>
  );
}
export default App;
