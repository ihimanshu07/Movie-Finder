const MovieCard = ({ movie: { title, vote_average, poster_path } }) => {
  const imageSrc =
    poster_path && poster_path.startsWith("http")
      ? poster_path
      : poster_path
      ? `https://image.tmdb.org/t/p/w500${poster_path}`
      : "/no-movie.png";

  return (
    <div className="movie-card">
      <img src={imageSrc} alt={title} />
      <div className="mt-4 px-2 pb-2 ">
        <h3>{title}</h3>

        <div className="content">
          <div className="rating">
            <img src="/star.svg" alt="star Icon" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
export default MovieCard;