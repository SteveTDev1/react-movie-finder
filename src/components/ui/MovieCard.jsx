import { Link } from "react-router-dom";

const MovieCard = ({ movie }) => {
  return (
    <article className="movie-card">
      <Link to={`/${movie.imdbID}`}>

        {movie.Poster !== "N/A" ? (
          <img
            className="movie-card__img"
            src={movie.Poster}
            alt={`${movie.Title} poster`}
            onError={(event) => {
              event.currentTarget.style.display = "none";
              event.currentTarget.nextElementSibling.hidden = false;
            }}
          />
        ) : null}

        <div
          className="movie-card__poster-placeholder"
          hidden={movie.Poster !== "N/A"}
        >
          Poster unavailable
        </div>

        <h2 className="movie-card__title">
          {movie.Title}
        </h2>

        <p className="movie-card__year">
          {movie.Year}
        </p>

      </Link>
    </article>
  );
};

export default MovieCard;