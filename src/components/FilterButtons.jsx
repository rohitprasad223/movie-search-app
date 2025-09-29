export default function FilterButtons({ showFavs, setShowFavs, favCount }) {
  return (
    <div className="d-flex gap-2 mb-3">
      <button
        className={`btn ${!showFavs ? "btn-primary" : "btn-outline-primary"}`}
        onClick={() => setShowFavs(false)}
      >
        All
      </button>
      <button
        className={`btn ${showFavs ? "btn-warning text-dark" : "btn-outline-warning"}`}
        onClick={() => setShowFavs(true)}
      >
        ⭐ Favorites ({favCount})
      </button>
    </div>
  );
}
