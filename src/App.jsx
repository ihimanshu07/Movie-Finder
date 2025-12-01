import React, { useEffect, useState } from "react";
import Search from "./component/search.jsx";
import MovieCard from "./component/MovieCard.jsx";
import { updateSearchcount, getTrendingMovies } from "./appwrite.js";

const API_BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: "GET",
  headers: {
    Accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState(null);
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [trendingMovies, setTrendingMovies] = useState([]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Fetch Movies
  const fetchMovies = async (query = "") => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const endpoint = query
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
        : `${API_BASE_URL}/movie/popular`;

      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setMovieList(data.results || []);

      // UPDATE SEARCH COUNT + REFRESH TRENDING
      if (query && data.results.length > 0) {
        await updateSearchcount(query, data.results[0]);
        await loadTrendingMovies();
      }
    } catch (error) {
      console.error("Error fetching movies:", error);
      setErrorMessage("Failed to fetch movies. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  // Load trending movies
  const loadTrendingMovies = async () => {
    try {
      const movies = await getTrendingMovies();
      setTrendingMovies(movies);
    } catch (error) {
      console.log("Error fetching trending movies:", error);
    }
  };

  // Fetch when search updates
  useEffect(() => {
    fetchMovies(debouncedSearch);
  }, [debouncedSearch]);

  // Load trending initially
  useEffect(() => {
    loadTrendingMovies();
  }, []);

  return (
    <main>
      <div className="pattern"></div>

      <div className="wrapper">
        <header>
          <img src="./hero.png" alt="hero Banner" />
          <h1>
            Find <span className="text-gradient">Movies</span> You'll Enjoy
            Without Hassle
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        {/* Trending Movies */}
        <section className="trending-movies">
          <h2>Trending Movies</h2>

          {trendingMovies.length > 0 ? (
            <ul>
              {trendingMovies.map((item, index) => {
                const relativePoster = item.poster_url?.startsWith("http")
                  ? item.poster_url.replace("https://image.tmdb.org/t/p/w500", "")
                  : item.poster_url;

                return (
                  <li key={item.$id}>
                    <p>{index + 1}.</p>

                    <MovieCard
                      movie={{
                        id: item.movie_id,
                        title: item.title,
                        poster_path: relativePoster,
                      }}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <p className="text-white/60 mt-4 text-sm">
              Trending movies will appear here after a few successful searches.
            </p>
          )}
        </section>

        {/* All Movies */}
        <section className="all-movies">
          <h2>All Movies</h2>

          {isLoading ? (
            <p className="text-white">Loading movies...</p>
          ) : errorMessage ? (
            <p className="text-white/50">{errorMessage}</p>
          ) : (
            <ul>
              {movieList.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
};

export default App;
