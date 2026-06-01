const express = require('express');
const app = express();
const cors = require('cors');
// Load the movies metadata file
const moviesData = require('./movies_metadata.json');

app.use(cors());
app.use(express.json());

// Endpoint 1: List all movies (returns title, tagline, vote_average, and id)
app.get('/api/movies', (req, res) => {
  const summarizedMovies = moviesData.map(movie => ({
    id: movie.id,
    title: movie.title,
    tagline: movie.tagline,
    vote_average: movie.vote_average
  }));
  res.json(summarizedMovies);
});

// Endpoint 2: Get a single movie by its ID
app.get('/api/movies/:id', (req, res) => {
  const movieId = req.params.id;
  // Convert ID to match the JSON type (string or number)
  const movie = moviesData.find(m => String(m.id) === String(movieId));
  
  if (movie) {
    res.json(movie);
  } else {
    res.status(404).json({ message: "Movie not found" });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Express server is running on port ${PORT}`);
});