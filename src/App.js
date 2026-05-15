import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [favourites, setFavourites] = useState([]);

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm);
  };

  const handleFavourite = (movie) => {
    setFavourites((prev) =>
      prev.some((f) => f.id === movie.id)
        ? prev.filter((f) => f.id !== movie.id)
        : [...prev, movie]
    );
  };

  return (
    <div className="app">
      <nav>
        <h1>🎬 MovieX</h1>
        <span style={{ color: '#E24B4A' }}>
          ❤️ Favourites ({favourites.length})
        </span>
      </nav>
      <div className="hero">
        <h2>Find Your Next Favourite Movie</h2>
        <p>Search millions of movies and save your favourites</p>
        <SearchBar onSearch={handleSearch} />
      </div>
      <MovieGrid
        query={query}
        favourites={favourites}
        onFavourite={handleFavourite}
      />
    </div>
  );
}

export default App; 