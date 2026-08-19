import { Star, Play, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

const MovieCard = ({ movie }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  // Check whether movie is already saved
  useEffect(() => {
    const savedMovies =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const exists = savedMovies.some(
      (item) => item.id === movie.id
    );

    setIsFavorite(exists);
  }, [movie.id]);

  // Add/remove favorite
  const toggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const savedMovies =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      const updatedMovies = savedMovies.filter(
        (item) => item.id !== movie.id
      );

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedMovies)
      );

      setIsFavorite(false);
    } else {
      const updatedMovies = [...savedMovies, movie];

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedMovies)
      );

      setIsFavorite(true);
    }
  };

  return (
    <Link
      to={`/movies/${movie.id}`}
      className="group block min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#111] transition duration-300 hover:-translate-y-2 hover:border-red-500/50 hover:shadow-xl"
    >
      {/* Poster */}
      <div className="relative h-96 overflow-hidden">

        <img
          src={movie.image}
          alt={movie.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/500x750/111111/ffffff?text=Movie";
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/30 opacity-0 transition duration-300 group-hover:opacity-100" />

        {/* Rating */}
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-md bg-black/80 px-2 py-1 text-sm font-semibold text-white">
          <Star
            size={14}
            fill="currentColor"
            className="text-yellow-400"
          />
          {movie.rating}
        </div>

        {/* Favorite Button */}
        <button
          type="button"
          onClick={toggleFavorite}
          aria-label={
            isFavorite
              ? `Remove ${movie.title} from favorites`
              : `Add ${movie.title} to favorites`
          }
          className={`absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/80 transition duration-300 hover:scale-110 ${
            isFavorite
              ? "text-red-500"
              : "text-white"
          }`}
        >
          <Heart
            size={19}
            fill={isFavorite ? "currentColor" : "none"}
          />
        </button>

        {/* Play Button */}
        <div className="absolute left-1/2 top-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow-lg transition duration-300 group-hover:opacity-100">
          <Play size={20} fill="currentColor" />
        </div>

      </div>

      {/* Movie Details */}
      <div className="p-4">

        <h3 className="truncate text-lg font-bold text-white">
          {movie.title}
        </h3>

        <div className="mt-1 flex items-center gap-2 text-sm text-gray-400">
          <span>{movie.year}</span>
          <span>•</span>
          <span>{movie.genre}</span>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-gray-400">
          {movie.description}
        </p>

      </div>
    </Link>
  );
};

export default MovieCard;