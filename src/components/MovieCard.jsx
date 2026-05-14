import React from 'react';

function MovieCard({ movie, onFavourite, isFavourite }) {
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w300${movie.poster_path}`
    : 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <div className="movie-card">
      <img src={posterUrl} alt={movie.title} />
      <div className="movie-info">
        <h3>{movie.title}</h3>
        <div className="movie-meta">
          <span className="year">
            {movie.release_date?.split('-')[0]}
          </span>
          <span className="rating">
            ⭐ {movie.vote_average?.toFixed(1)}
          </span>
        </div>
        <button
          className={`fav-btn ${isFavourite ? 'active' : ''}`}
          onClick={() => onFavourite(movie)}
        >
          {isFavourite ? '❤️ Saved' : '🤍 Save'}
        </button>
      </div>
    </div>
  );
}

export default MovieCard;

