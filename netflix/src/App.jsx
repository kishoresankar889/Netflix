import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Homescreen from './page/homescreen/homescreen.jsx';
import Play from './play/play.jsx';
import Auth from './page/auth/auth.jsx';


const App = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Check if user is logged in on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('netflixUser')
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error('Error parsing saved user:', error)
      }
    }
    setLoading(false)
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('netflixUser', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('netflixUser')
  }

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        backgroundColor: '#141414',
        color: '#fff'
      }}>
        <p>Loading...</p>
      </div>
    )
  }

  return (
    <div className="app">
      <Router>
        <Routes>
          <Route 
            path="/login" 
            element={user ? <Navigate to="/" /> : <Auth onLogin={handleLogin} />} 
          />
          
          {user ? (
            <>
              <Route path="/" element={<Homescreen onLogout={handleLogout} />} />
              <Route path="/play/:id" element={<Play />} />
            </>
          ) : (
            <Route path="*" element={<Navigate to="/login" />} />
          )}
        </Routes>
      </Router>
    </div>
  );
};

export default App;
