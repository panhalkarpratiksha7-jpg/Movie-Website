import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  Play,
  Heart,
  ArrowLeft,
  Check,
} from "lucide-react";

import movies from "../data/movies";

const MovieDetails = () => {
  const { id } = useParams();

  const movie = movies.find(
    (movie) => movie.id === Number(id)
  );

  const [isFavorite, setIsFavorite] = useState(false);

  // Check if movie is already in favorites
  useEffect(() => {
    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    const alreadyFavorite = savedFavorites.some(
      (item) => item.id === movie?.id
    );

    setIsFavorite(alreadyFavorite);
  }, [movie]);

  // Add / Remove favorite
  const handleFavorite = () => {
    const savedFavorites =
      JSON.parse(localStorage.getItem("favorites")) || [];

    if (isFavorite) {
      const updatedFavorites = savedFavorites.filter(
        (item) => item.id !== movie.id
      );

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );

      setIsFavorite(false);
    } else {
      const updatedFavorites = [
        ...savedFavorites,
        movie,
      ];

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );

      setIsFavorite(true);
    }
  };

  // Movie not found
  if (!movie) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050505] text-white">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Movie Not Found
          </h1>

          <Link
            to="/movies"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-3 font-semibold hover:bg-red-700"
          >
            <ArrowLeft size={18} />
            Back to Movies
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505] px-4 pb-16 pt-28 text-white">

      <div className="mx-auto max-w-6xl">

        {/* Back Button */}
        <Link
          to="/movies"
          className="mb-8 inline-flex items-center gap-2 text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Movies
        </Link>

        {/* Movie Details */}
        <div className="grid gap-10 md:grid-cols-[320px_1fr]">

          {/* Poster */}
          <div>
            <img
              src={movie.image || movie.poster}
              alt={movie.title}
              className="w-full rounded-2xl object-cover shadow-2xl"
            />
          </div>

          {/* Information */}
          <div className="flex flex-col justify-center">

            {/* Genre */}
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-red-500">
              {movie.genre}
            </p>

            {/* Title */}
            <h1 className="text-4xl font-bold md:text-5xl">
              {movie.title}
            </h1>

            {/* Movie Info */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-gray-400">

              <span>
                {movie.year || movie.releaseYear}
              </span>

              <span>•</span>

              <span>
                ⭐ {movie.rating}/10
              </span>

              <span>•</span>

              <span>
                Movie
              </span>

            </div>

            {/* Description */}
            <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
              {movie.description}
            </p>

            <p className="mt-4 max-w-2xl leading-7 text-gray-400">
              Experience this movie on CineVerse and discover
              an unforgettable story filled with memorable
              characters, emotions, and moments.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">

              {/* WATCH TRAILER */}
              <button
                type="button"
                onClick={() => {
                  if (movie.trailer) {
                    window.open(
                      movie.trailer,
                      "_blank",
                      "noopener,noreferrer"
                    );
                  } else {
                    alert("Trailer is not available.");
                  }
                }}
                className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
              >
                <Play size={19} fill="currentColor" />
                Watch Trailer
              </button>

              {/* FAVORITE */}
              <button
                type="button"
                onClick={handleFavorite}
                className={`flex items-center gap-2 rounded-lg border px-6 py-3 font-semibold transition ${
                  isFavorite
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-white/20 bg-white/5 text-white hover:border-red-500 hover:bg-red-500/10"
                }`}
              >
                {isFavorite ? (
                  <>
                    <Check size={19} />
                    Added to Favorites
                  </>
                ) : (
                  <>
                    <Heart size={19} />
                    Add to Favorites
                  </>
                )}
              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default MovieDetails;