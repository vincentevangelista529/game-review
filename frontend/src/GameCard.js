import './GameCard.css'

function GameCard({ game }) {
  return (
    <div className="game-card">
      <img src={game.background_image} alt={game.name} width="200"/>
      <div className="game-card-info">
      <h3>{game.name.length > 30 ? game.name.slice(0, 30) + '...': game.name}</h3>
      <p>⭐Rating: {game.rating > 0 ? game.rating :  'N/A'}</p>
      <p>📅Date Released: {game.released?.slice(0, 4) || 'TBA'}</p>
      </div>
    </div>
  )
}


export default GameCard;