import { useParams, useNavigate } from "react-router-dom";
import sampleMovies from "../data/sampleMovies";

export default function MovieDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = sampleMovies.find((m) => m.id === parseInt(id));

  if (!movie) return <p className="text-center mt-5">Movie not found!</p>;

  // Related Movies
  const relatedMovies = sampleMovies
    .filter(
      (m) =>
        m.genre.split(",")[0] === movie.genre.split(",")[0] &&
        m.id !== movie.id
    )
    .slice(0, 3);

  return (
    <div className="movie-detail-page">
      {/* 🔥 Blurred Background */}
      <div
        className="movie-bg"
        style={{ backgroundImage: `url(${movie.poster})` }}
      />

      <div className="container py-4 text-white position-relative">
        <button className="btn btn-danger mb-3" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="row">
          {/* Poster */}
          <div className="col-md-4">
            <img
              src={movie.poster}
              className="img-fluid rounded shadow"
              alt={movie.title}
            />
          </div>

          {/* Info Section */}
          <div className="col-md-8">
            <h2 className="fw-bold">
              {movie.title} ({movie.year})
            </h2>
            <p>
              <strong>Genre:</strong> {movie.genre}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {movie.rating}
            </p>
            {movie.director && (
              <p>
                <strong>Director:</strong> {movie.director}
              </p>
            )}
            {movie.cast && (
              <p>
                <strong>Cast:</strong> {movie.cast.join(", ")}
              </p>
            )}
            <p>
              <strong>Plot:</strong> {movie.plot}
            </p>

            {movie.trailer && (
              <a
                href={movie.trailer}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning mt-2 me-2"
              >
                🎥 Watch Trailer
              </a>
            )}

            {movie.ott && (
              <div className="mt-3">
                <h5 className="text-warning">Available On:</h5>
                <a
                  href={movie.ott.netflix}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-warning me-2 my-1"
                >
                  📺 Netflix
                </a>
                <a
                  href={movie.ott.prime}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-warning me-2 my-1"
                >
                  🎬 Prime Video
                </a>
                <a
                  href={movie.ott.disney}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-warning my-1"
                >
                  🏰 Disney+
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Related Movies */}
        {relatedMovies.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-3 text-warning">Related Movies</h4>
            <div className="row g-3">
              {relatedMovies.map((rel) => (
                <div key={rel.id} className="col-6 col-md-4">
                  <div
                    className="card bg-dark text-white h-100"
                    style={{ cursor: "pointer" }}
                    onClick={() => navigate(`/movie/${rel.id}`)}
                  >
                    <img
                      src={rel.poster}
                      className="card-img-top"
                      style={{ height: "200px", objectFit: "cover" }}
                      alt={rel.title}
                    />
                    <div className="card-body">
                      <h6 className="card-title">{rel.title}</h6>
                      <p className="text-warning mb-0">⭐ {rel.rating}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
