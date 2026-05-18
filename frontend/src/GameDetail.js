import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import './GameDetail.css';


  function GameDetail() {
    const { id } = useParams();
    const [game, setGame] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [reviewText, setReviewText] = useState('');
    const token = localStorage.getItem('token');
    const username = localStorage.getItem('username');

    useEffect(() => {
      fetch(`http://localhost:5000/games/${id}`)
       .then(res => res.json())
       .then(data => setGame(data));

       fetch(`http://localhost:5000/reviews/${id}`)
        .then(res => res.json())
        .then(data => setReviews(data));

    }, [id]);
    async function submitReview() {
      const token = localStorage.getItem('token');

      await fetch('http://localhost:5000/reviews', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          game_id: id,
          game_name: game.name,
          rating,
          review: reviewText
        })
      });

      setReviewText('');
      fetch(`http://localhost:5000/reviews/${id}`)
      .then(res => res.json())
      .then(data => setReviews(data));
    }
    return (
      <div>
        {game && (
          <div className="game-detail">
            <h1>{game.name}</h1>
            <img src={game.background_image} alt={game.name} width="400" />
            <p>Rating: {game.rating}</p>
          </div>
        )}
        <h2>Reviews</h2>
        { token &&(
          <div className="review-form">
            <select value={rating} onChange={e => setRating(e.target.value)}> 
             <option value={1}>⭐ 1</option>
      <option value={2}>⭐⭐ 2</option>
      <option value={3}>⭐⭐⭐ 3</option>
      <option value={4}>⭐⭐⭐⭐ 4</option>
      <option value={5}>⭐⭐⭐⭐⭐ 5</option>
            </select>
            <textarea placeholder="write your review..."
            value={reviewText}
            onChange={e => setReviewText(e.target.value)}
            />
            <button onClick={submitReview}>Submit Review</button>
          </div>
        )}

        {reviews.length > 0 ? (
  reviews.map(review => (
    <div className="review-card" key={review.id}>
      <p>⭐ {review.rating}/5</p>
      <p>{review.review}</p>
      <small>by  {review.username}</small>
    </div>
  ))
) : (
  <p className="no-reviews">No reviews yet. Be the first!</p>
)}
        
        
      </div>
    )
  }

  export default GameDetail;


