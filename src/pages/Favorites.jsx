import { useEffect, useState } from "react";
import { Heart, Search } from "lucide-react";
import MovieCard from "../components/MovieCard";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  const loadFavorites = () => {
    const savedMovies =
      JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(savedMovies);
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  return (
    <main className="min-h-screen bg-[#080808] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-10">

      <div className="mx-auto w-full max-w-7xl">

        {/* Heading */}
        <div className="text-center">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-600/10">
            <Heart
              size={30}
              className="text-red-500"
              fill="currentColor"
            />
          </div>

          <h1 className="mt-5 text-4xl font-bold sm:text-5xl">
            My Favorites
          </h1>

          <p className="mt-3 text-gray-400">
            Movies you've saved for later.
          </p>

        </div>

        {/* Movies */}
        {favorites.length > 0 ? (

          <>
            <p className="mt-12 text-sm text-gray-500">
              {favorites.length}{" "}
              {favorites.length === 1
                ? "movie"
                : "movies"}{" "}
              saved
            </p>

            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {favorites.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                />
              ))}

            </div>
          </>

        ) : (

          /* Empty State */
          <div className="mx-auto mt-16 flex max-w-lg flex-col items-center rounded-2xl border border-white/10 bg-[#111] px-6 py-16 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Search
                size={28}
                className="text-gray-500"
              />
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              No Favorites Yet
            </h2>

            <p className="mt-3 leading-7 text-gray-500">
              Browse movies and click the heart icon to
              add your favorite movies here.
            </p>

            <a
              href="/movies"
              className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
            >
              Explore Movies
            </a>

          </div>

        )}

      </div>

    </main>
  );
};

export default Favorites;