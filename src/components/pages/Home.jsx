import { useState } from "react";
import MovieCard from "../ui/MovieCard";
import Nav from "../ui/Nav";

const Home = () => {
  const [sortBy, setSortBy] = useState(
    () => sessionStorage.getItem("sortBy") || "title",
  );

  const [movies, setMovies] = useState(() => {
    const savedMovies = sessionStorage.getItem("movies");
    return savedMovies ? JSON.parse(savedMovies) : [];
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const sortedMovies = [...movies].sort((a, b) => {
    if (sortBy === "title") {
      return a.Title.localeCompare(b.Title);
    }

    if (sortBy === "year") {
      return parseInt(b.Year) - parseInt(a.Year);
    }

    return 0;
  });

  return (
    <>
      <Nav setMovies={setMovies} setLoading={setLoading} setError={setError} />
      <main className="main">
        <section aria-labelledby="results-heading">
          <div className="controls">
            <h2 id="results-heading">Search results</h2>

            <label htmlFor="sortSelect">
              Sort by
              <select
                id="sortSelect"
                value={sortBy}
                onChange={(event) => {
                  setSortBy(event.target.value);
                  sessionStorage.setItem("sortBy", event.target.value);
                }}
              >
                <option value="title">Title</option>
                <option value="year">Year</option>
              </select>
            </label>
          </div>
          {error && (
            <p className="search__error" role="alert">
              {error}
            </p>
          )}

          <div className="movie-grid">
            {loading
              ? Array.from({ length: 10 }).map((_, index) => (
                  <div className="movie-card" key={index}>
                    <div className="movie-card__img--skeleton"></div>
                    <div className="movie-card__title--skeleton"></div>
                    <div className="movie-card__year--skeleton"></div>
                  </div>
                ))
              : sortedMovies.map((movie) => (
                  <MovieCard key={movie.imdbID} movie={movie} />
                ))}
          </div>
        </section>
      </main>
    </>
  );
};

export default Home;
