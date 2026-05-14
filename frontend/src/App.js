import { useState, useEffect} from 'react';
import './App.css';
import GameCard from './GameCard';
import Navbar from './Navbar';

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
      <div className="search-container">
      <input
      value={search}  
      onChange={e => setSearch(e.target.value)}
      placeholder='Search Games...'/>
      <button onClick={fetchGame}>Search</button>
      </div>
      <div className="games-grid">
      {games.map(game => (
        <GameCard key ={game.id} game = {game} />
      ))}
      </div>
    </div>
  )
}


export default App;
