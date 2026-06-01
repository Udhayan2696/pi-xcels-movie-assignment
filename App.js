import React, { useState, useEffect } from 'react';
import './App.css'; 

function ListMovies() {
  const [movies, setMovies] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fetch all movies on page load
  useEffect(() => {
    fetch('/api/movies')
      .then((res) => res.json())
      .then((data) => {
        setMovies(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching movies:", err));
  }, []);

  // Fetch a single movie's full details when clicked
  const handleMovieClick = (id) => {
    setLoading(true);
    fetch(`/api/movies/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setSelectedMovie(data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching single movie:", err));
  };

  if (loading) {
    return <div className="loading">Loading movies...</div>;
  }

  // --- SCREEN 2: SINGLE MOVIE VIEW ---
  if (selectedMovie) {
    return (
      <div className="container">
        <button className="back-btn" onClick={() => setSelectedMovie(null)}>
          ← Back to Movies List
        </button>
        <div className="movie-detail-card">
          <h1>{selectedMovie.title}</h1>
          {selectedMovie.tagline && <p className="tagline">"{selectedMovie.tagline}"</p>}
          <hr />
          <div className="detail-grid">
            <p><strong>Rating:</strong> {selectedMovie.vote_average} / 10</p>
            <p><strong>Runtime:</strong> {selectedMovie.runtime} minutes</p>
            <p>
              <strong>Release Date:</strong>{' '}
              {new Date(selectedMovie.release_date).toLocaleDateString(undefined, {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </p>
          </div>
          {selectedMovie.overview && (
            <div className="overview">
              <h3>Overview</h3>
              <p>{selectedMovie.overview}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- SCREEN 1: MOVIES LIST VIEW ---
  return (
    <div className="container">
      <header>
        <h1>Featured Movies</h1>
        <p>Select a movie to view its full details</p>
      </header>
      <div className="movie-responsive-grid">
        {movies.map((movie) => (
          <div 
            key={movie.id} 
            className="movie-card" 
            onClick={() => handleMovieClick(movie.id)}
          >
            <h3>{movie.title}</h3>
            {movie.tagline ? <p className="movie-tagline">"{movie.tagline}"</p> : <p className="movie-tagline-empty"></p>}
            <div className="rating">⭐ {movie.vote_average || 'N/A'}/10</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ListMovies;