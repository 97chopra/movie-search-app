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
      <h1>🎬 MovieX</h1>
      <SearchBar onSearch={handleSearch} />
      <MovieGrid
        query={query}
        favourites={favourites}
        onFavourite={handleFavourite}
      />
    </div>
  );
}

export default App;