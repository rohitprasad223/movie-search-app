import { useNavigate } from "react-router-dom";

export default function MovieCard({ movie, isFav, toggleFav }) {
  const navigate = useNavigate();

  return (
    <div className="card bg-dark text-white shadow-sm h-100">
      <img
        src={movie.poster}
        className="card-img-top"
        alt={movie.title}
        style={{ height: "300px", objectFit: "cover", cursor: "pointer" }}
        onClick={() => navigate(`/movie/${movie.id}`)}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{movie.title}</h5>
        <p className="card-text text-secondary">{movie.year}</p>
        <p className="card-text text-warning">⭐ {movie.rating}</p>
        <p className="card-text"><small>{movie.genre}</small></p>
        <button
          className={`btn mt-auto ${isFav ? "btn-warning" : "btn-outline-warning"}`}
          onClick={() => toggleFav(movie.id)}
        >
          {isFav ? "Unfavorite" : "Favorite"}
        </button>
      </div>
    </div>
  );
}
