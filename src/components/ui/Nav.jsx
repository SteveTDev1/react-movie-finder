const Nav = ({ setMovies, setLoading, setError }) => {
  const apiKey = process.env.REACT_APP_OMDB_API_KEY;

  const handleSubmit = async (event) => {
    event.preventDefault();

    const query = event.currentTarget.elements["movie-search"].value.trim();
    if (!query) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${apiKey}`
      );

      if (!response.ok) {
        throw new Error("Request failed");
      }

      const data = await response.json();

      if (data.Response === "False") {
        setError(data.Error || "No movies found.");
        setMovies([]);
        sessionStorage.removeItem("movies");
        return;
      }

      setMovies(data.Search ?? []);

      sessionStorage.setItem(
        "movies",
        JSON.stringify(data.Search ?? [])
      );

    } catch (error) {
      setError("Unable to retrieve movies. Please try again.");
      setMovies([]);
      sessionStorage.removeItem("movies");
    } finally {
      setLoading(false);
    }
  };

  return (
    <header className="nav">
      <div className="logo">
        <h1 className="logo__title">
          Movie <span>Finder</span>
        </h1>
      </div>

      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-form__group">
          <input
            className="search-form__input"
            id="movie-search"
            type="search"
            placeholder="Search movies..."
            aria-label="Search movies"
          />

          <button
            className="search-form__button"
            type="submit"
            aria-label="Search"
          >
            🔍
          </button>
        </div>
      </form>
    </header>
  );
};

export default Nav;