import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

const MovieDetails = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [error, setError] = useState("");
  const apiKey = process.env.REACT_APP_OMDB_API_KEY;

useEffect(() => {
  const fetchMovie = async () => {
    setError("");
    setMovie(null);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${apiKey}&plot=full`
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();

      if (data.Response === "False") {
        setError(data.Error || "Movie not found.");
        return;
      }

      setMovie(data);

    } catch (error) {
      setError("Unable to retrieve movie details. Please try again.");
    }
  };

  fetchMovie();
}, [id, apiKey]);

if (error) {
  return (
    <>
      <main className="main">
        <div className="movie-details__container">
          <Link to="/" className="movie-details__back-link">
            ← Back to search
          </Link>

          <p className="search__error" role="alert">
            {error}
          </p>
        </div>
      </main>
    </>
  );
}

  if (!movie) {
    return (
      <>
        <main className="main">
          <div className="movie-details__container">
            <div className="movie-details__back">
              <Link to="/" className="movie-details__back-link">
                ← Back to search
              </Link>
            </div>

            <div className="movie-details__content">
              <div className="movie-details__poster--wrapper">
                <div className="movie-details__poster--skeleton"></div>
              </div>

              <div className="movie-details__info">
                <div className="movie-details__title--skeleton"></div>
                <div className="movie-details__line--skeleton"></div>
                <div className="movie-details__line--skeleton"></div>
                <div className="movie-details__line--skeleton"></div>
                <div className="movie-details__plot--skeleton"></div>
                <div className="movie-details__line--skeleton"></div>
                <div className="movie-details__line--skeleton"></div>
              </div>
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <main className="main">
        <div className="movie-details__container">
          <div className="movie-details__back">
            <Link to="/" className="movie-details__back-link">
              ← Back to search
            </Link>
          </div>

          <div className="movie-details__content">
            <div className="movie-details__poster--wrapper">
              {movie.Poster !== "N/A" ? (
                <img
                  className="movie-details__poster"
                  src={movie.Poster}
                  alt={movie.Title}
                />
              ) : (
                <div className="movie-details__poster-placeholder">
                  Poster unavailable
                </div>
              )}
            </div>

            <div className="movie-details__info">
              <h1 className="movie-details__title">{movie.Title}</h1>

              <p className="movie-details__year">Year: {movie.Year}</p>

              <p className="movie-details__rating">
                IMDb Rating: {movie.imdbRating}
              </p>

              <p className="movie-details__released">
                Released: {movie.Released}
              </p>

              <div className="movie-details__text--wrapper">
                <div className="movie-details__detail">
                  <h3>Plot</h3>
                  <p>{movie.Plot}</p>
                </div>

                <div className="movie-details__detail">
                  <h3>Director</h3>
                  <p>{movie.Director}</p>
                </div>

                <div className="movie-details__detail">
                  <h3>Actors</h3>
                  <p>{movie.Actors}</p>
                </div>

                <div className="movie-details__detail">
                  <h3>Genre</h3>
                  <p>{movie.Genre}</p>
                </div>

                <div className="movie-details__detail">
                  <h3>Runtime</h3>
                  <p>{movie.Runtime}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default MovieDetails;
