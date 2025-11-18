import React, { useState, useEffect } from 'react';
import './nav.css';
import { useNavigate } from 'react-router-dom';

const Nav = ({ onLogout }) => {
  const [show, setShow] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate();

  const transitionNavBar = () => {
    if (window.scrollY > 100) {
      setShow(true);
    } else {
      setShow(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', transitionNavBar);
    return () => window.removeEventListener('scroll', transitionNavBar);
  }, []);

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    const q = searchTerm.trim()
    if (!q) return
    // Navigate to a search route with query param (create route if desired)
    navigate(`/search?query=${encodeURIComponent(q)}`)
    setSearchTerm('')
    setShowMenu(false)
  }

  return (
    <div className={`nav ${show ? 'nav__black' : ''}`}>
      <div className="nav__contents">
        <img
          className="nav__logo"
          src="https://images.seeklogo.com/logo-png/25/2/netflix-logo-png_seeklogo-256429.png"
          alt="Netflix Logo"
        />

        <form className="nav__search" onSubmit={handleSearchSubmit}>
          <input
            type="text"
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            aria-label="Search"
          />
        </form>

        <div className="nav__menu">
          <button 
            className="nav__avatar"
            onClick={() => setShowMenu(!showMenu)}
            title="User Menu"
          >
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/0b/Netflix-avatar.png"
              alt="User Avatar"
            />
          </button>
          {showMenu && (
            <div className="nav__dropdown">
              <button 
                className="nav__logout"
                onClick={handleLogout}
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Nav;
