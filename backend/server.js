require('dotenv').config();
const express = require('express');
const app = express();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const cors = require('cors');

app.use(cors());

app.use(express.json());

const Database = require('better-sqlite3');
const db = new Database('users.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password TEXT NOT NULL
  );
  
  CREATE TABLE IF NOT EXISTS reviews (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    game_id TEXT,
    game_name TEXT,
    rating INTEGER,
    review TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`)

app.post('/register', async function(req, res){
  const { username, password } = req.body;

  try {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    
    db.prepare ('INSERT INTO users (username, password) VALUES (?, ?) ').run(username, hashedPassword);
    
    res.json({ success: true, message: 'User Registered!'});
   
    } catch(error) {
      res.status(500).json({ message: 'Username Already Exist! '})
  }
})

app.post('/login', async function(req, res){
  const { username, password } = req.body;
  try {
    const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username);

    if(!user){
      return res.status(404).json({ message: 'User not Found'})
    }
    
    const passwordMatch = await bcrypt.compare(password, user.password)
    
    if(passwordMatch) {
      const token = jwt.sign({ id: user.id, username: user.username }, process.env.JWT_SECRET);
      res.json({ success: true, token, username: user.username });
    } else {
      res.status(401).json({ message: 'Invalid Credentials'});
    }
  } catch(error) {
    console.error(error);
    res.status(500).json({ message: 'An error occured'})
  }
})

app.post('/reviews', function(req, res){
  const { game_id, game_name, rating, review } = req.body;
  const token = req.headers.authorization?.split(' ')[1];
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user_id = decoded.id

    db.prepare('INSERT INTO reviews (user_id, game_id, game_name, rating, review) VALUES (?, ?, ?, ?, ?)')
      .run(user_id, game_id, game_name, rating, review);

    res.json({ success: true, message: 'Review Submitted!' });
  } catch(error) {
    res.status(401).json({ message: 'Unauthorized' });
  }
})


app.get('/games', async function(req,res){
  const search = req.query.search || 'popular';
  const apiKey = process.env.RAWG_API_KEY;

  const response = await fetch(`https://api.rawg.io/api/games?search=${search}&key=${apiKey}`);
  const data = await response.json();

  res.json(data.results)
})

app.get('/games/:id', async function(req, res){
  const id = req.params.id;
  const apiKey = process.env.RAWG_API_KEY;

  const response = await fetch(`https://api.rawg.io/api/games/${id}?key=${apiKey}`);
  const data = await response.json();

  res.json(data);
})

app.get('/reviews/:gameId', function(req, res){
  const reviews = db.prepare(`
    SELECT reviews.*, users.username
    from reviews
    JOIN users ON reviews.user_id = users.id
    WHERE game_id = ?
    `).all(req.params.gameId);
  res.json(reviews);
})





app.listen(5000, function(){
  console.log('server running on http://localhost:5000')
})


