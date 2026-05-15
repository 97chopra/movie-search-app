import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import MovieGrid from './components/MovieGrid';
import Filters from './components/Filters';
import Favourites from './pages/Favourites';
import './App.css';

function App() {
  const [query, setQuery] = useState('');
  const [favourites, setFavourites] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [page, setPage] = useState('home');

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm);
    setPage('home');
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
        <div style={{ display: 'flex', gap: '20px' }}>
          <button
            className={`nav-btn ${page === 'home' ? 'active' : ''}`}
            onClick={() => setPage('home')}
          >
            Home
          </button>
          <button
            className={`nav-btn ${page === 'favourites' ? 'active' : ''}`}
            onClick={() => setPage('favourites')}
          >
            ❤️ Favourites ({favourites.length})
          </button>
        </div>
      </nav>

      {page === 'home' && (
        <>
          <div className="hero">
            <h2>Find Your Next Favourite Movie</h2>
            <p>Search millions of movies and save your favourites</p>
            <SearchBar onSearch={handleSearch} />
          </div>
          <Filters
            selectedGenre={selectedGenre}
            selectedYear={selectedYear}
            onGenreChange={setSelectedGenre}
            onYearChange={setSelectedYear}
          />
          <MovieGrid
            query={query}
            favourites={favourites}
            onFavourite={handleFavourite}
            selectedGenre={selectedGenre}
            selectedYear={selectedYear}
          />
        </>
      )}

      {page === 'favourites' && (
        <Favourites
          favourites={favourites}
          onFavourite={handleFavourite}
        />
      )}
    </div>
  );
}

export default App;