import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import './App.css';

function App() {
  const [query, setQuery] = useState('');

  const handleSearch = (searchTerm) => {
    setQuery(searchTerm);
    console.log('Searching for:', searchTerm);
  };

  return (
    <div className="app">
      <h1>🎬 MovieX</h1>
      <SearchBar onSearch={handleSearch} />
    </div>
  );
}

export default App;