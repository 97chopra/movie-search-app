import { useState, useEffect } from 'react';

const API_KEY = process.env.REACT_APP_TMDB_KEY;
const BASE_URL = 'https://api.themoviedb.org/3';

function useMovies(query, selectedGenre, selectedYear) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      setError(null);
      try {
        let url;

        if (query) {
          url = `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`;
        } else {
          url = `${BASE_URL}/discover/movie?api_key=${API_KEY}&sort_by=popularity.desc`;
        }

        if (selectedGenre) url += `&with_genres=${selectedGenre}`;
        if (selectedYear) url += `&primary_release_year=${selectedYear}`;

        const res = await fetch(url);
        const data = await res.json();
        setMovies(data.results || []);
      } catch (err) {
        setError('Something went wrong. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [query, selectedGenre, selectedYear]);

  return { movies, loading, error };
}

export default useMovies;