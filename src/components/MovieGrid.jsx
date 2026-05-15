import React from 'react';
import MovieCard from './MovieCard';
import useMovies from '../hooks/useMovies';

function MovieGrid({ query, favourites, onFavourite, selectedGenre, selectedYear }) {
  const { movies, loading, error } = useMovies(query, selectedGenre, selectedYear);

  if (loading) return <div className="status">Loading movies...</div>;
  if (error) return <div className="status error">{error}</div>;
  if (movies.length === 0) return <div className="status">No movies found 🎬</div>;

  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          onFavourite={onFavourite}
          isFavourite={favourites.some((f) => f.id === movie.id)}
        />
      ))}
    </div>
  );
}

export default MovieGrid;