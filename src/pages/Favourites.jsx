import React from 'react';
import MovieCard from '../components/MovieCard';

function Favourites({ favourites, onFavourite }) {
  if (favourites.length === 0) {
    return (
      <div className="status">
        <p>No favourites yet!</p>
        <p style={{ fontSize: '14px', marginTop: '10px', color: '#666' }}>
          Search for movies and click Save to add them here ❤️
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 style={{ padding: '20px 40px', color: '#fff' }}>
        ❤️ My Favourites ({favourites.length})
      </h2>
      <div className="movie-grid">
        {favourites.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onFavourite={onFavourite}
            isFavourite={true}
          />
        ))}
      </div>
    </div>
  );
}

export default Favourites;