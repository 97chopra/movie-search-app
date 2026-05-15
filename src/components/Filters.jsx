import React from 'react';

const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 18, name: 'Drama' },
  { id: 878, name: 'Sci-Fi' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 16, name: 'Animation' },
];

const YEARS = ['2024', '2023', '2022', '2021', '2020'];

function Filters({ selectedGenre, selectedYear, onGenreChange, onYearChange }) {
  return (
    <div className="filters">
      <div className="filter-group">
        <span className="filter-label">Genre:</span>
        {GENRES.map((genre) => (
          <button
            key={genre.id}
            className={`filter-chip ${selectedGenre === genre.id ? 'active' : ''}`}
            onClick={() =>
              onGenreChange(selectedGenre === genre.id ? null : genre.id)
            }
          >
            {genre.name}
          </button>
        ))}
      </div>
      <div className="filter-group">
        <span className="filter-label">Year:</span>
        {YEARS.map((year) => (
          <button
            key={year}
            className={`filter-chip ${selectedYear === year ? 'active' : ''}`}
            onClick={() =>
              onYearChange(selectedYear === year ? null : year)
            }
          >
            {year}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Filters;