import { useState, useEffect} from 'react';
import './App.css';
import GameCard from './GameCard';
import Navbar from './Navbar';
import { Routes, Route } from 'react-router-dom';
import Login from './Login';
import Register from './Register';
import GameDetail from './GameDetail';
function App() {
  const [games, setGames] = useState([]);
  const [search, setSearch] = useState('');
  
  function fetchGame() {
    fetch(`http://localhost:5000/games?search=${search}`)
    .then(response => response.json())
    .then(data => setGames(data))
  }

  useEffect(() => {
    fetchGame();
  }, []);
  
  return (
  <div>
    <Navbar />
    <Routes>
      <Route path ="/game/:id" element={<GameDetail />} />
      <Route path="/" element={
        <>
          <div className="search-container">
            <input
              value={search}  
              onChange={e => setSearch(e.target.value)}
              placeholder='Search Games...'/>
            <button onClick={fetchGame}>Search</button>
          </div>
          <div className="games-grid">
            {games.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </>
      } />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  </div>
)
}


export default App;
