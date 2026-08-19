import { useState } from "react";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

const Genres = () => {
  const [selectedGenre, setSelectedGenre] = useState("Action");

  const genres = [
    "Action",
    "Comedy",
    "Horror",
    "Sci-Fi",
    "Drama",
    "Romance",
    "Thriller",
  ];

  const genreMovies = movies.filter(
    (movie) =>
      movie.genre.toLowerCase() === selectedGenre.toLowerCase()
  );

  return (
    <main className="min-h-screen bg-[#080808] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-10">

      <div className="mx-auto w-full max-w-7xl">

        {/* Heading */}
        <div className="text-center">

          <h1 className="text-4xl font-bold sm:text-5xl">
            Movie Genres
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-gray-400">
            Explore movies by your favorite genre and discover
            something new to watch.
          </p>

        </div>

        {/* Genre Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-3">

          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${
                selectedGenre === genre
                  ? "bg-red-600 text-white shadow-lg shadow-red-600/20"
                  : "border border-white/10 bg-[#151515] text-gray-400 hover:border-red-500/50 hover:text-white"
              }`}
            >
              {genre}
            </button>
          ))}

        </div>

        {/* Selected Genre */}
        <div className="mt-14">

          <div className="mb-6 flex items-center justify-between">

            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                {selectedGenre} Movies
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {genreMovies.length} movies available
              </p>
            </div>

          </div>

          {/* Movies */}
          {genreMovies.length > 0 ? (

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

              {genreMovies.map((movie) => (
                <MovieCard
                  key={movie.id}
                  movie={movie}
                />
              ))}

            </div>

          ) : (

            <div className="flex min-h-75 items-center justify-center rounded-xl border border-white/10 bg-[#111]">

              <p className="text-gray-500">
                No movies available in this genre.
              </p>

            </div>

          )}

        </div>

      </div>

    </main>
  );
};

export default Genres;