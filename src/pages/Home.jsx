 import { useState, useEffect } from "react";
import MovieCard from "../components/MovieCard";
import SearchBar from "../components/SearchBar";
import FilterButtons from "../components/FilterButtons";
import sampleMovies from "../data/sampleMovies";

export default function Home() {
  const [movies] = useState(sampleMovies);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );
  const [showFavs, setShowFavs] = useState(false);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFav = (id) => {
    setFavorites(prev =>
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  const filteredMovies = movies.filter(movie =>
    movie.title.toLowerCase().includes(search.toLowerCase())
  );

  const displayedMovies = showFavs
    ? filteredMovies.filter(movie => favorites.includes(movie.id))
    : filteredMovies;

  return (
    <div className="container my-4">
      <h1 className="text-center text-primary mb-4">🎬 Movie Search App</h1>
      <SearchBar search={search} setSearch={setSearch} />
      <FilterButtons showFavs={showFavs} setShowFavs={setShowFavs} favCount={favorites.length} />

      {displayedMovies.length === 0 ? (
        <p className="text-center text-secondary mt-5">😢 No movies found!</p>
      ) : (
        <div className="row g-4">
          {displayedMovies.map(movie => (
            <div key={movie.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
              <MovieCard movie={movie} isFav={favorites.includes(movie.id)} toggleFav={toggleFav} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
