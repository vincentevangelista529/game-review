import { Link } from 'react-router-dom';
import './Navbar.css';

  function Navbar() {
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    function handleLogout() {
      localStorage.removeItem('token');
      localStorage.removeItem('username');
      window.location.href = '/';
    }

    return (
      <nav className="navbar">
        <Link to="/" style={{ textDecoration: 'none' }}>
        <div className="navbar-logo">
          🎮 GameZel
        </div>
        </Link>
        <div className="navbar-links">
          {token ? (
            <>
            <span>Hi, {username}!</span>
            <button onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )
        }
        </div>
      </nav>
    )
  }

  export default Navbar;