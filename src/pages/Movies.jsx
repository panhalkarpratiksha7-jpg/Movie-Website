import { useMemo, useState } from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";

const Movies = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");

  const genres = [
    "All",
    "Action",
    "Comedy",
    "Horror",
    "Sci-Fi",
    "Drama",
    "Romance",
    "Thriller",
  ];

  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesGenre =
        selectedGenre === "All" ||
        movie.genre.toLowerCase() ===
          selectedGenre.toLowerCase();

      return matchesSearch && matchesGenre;
    });
  }, [searchTerm, selectedGenre]);

  const clearSearch = () => {
    setSearchTerm("");
  };

  return (
    <main className="min-h-screen bg-[#080808] px-4 pb-20 pt-28 text-white sm:px-6 lg:px-10">

      <div className="mx-auto w-full max-w-7xl">

        {/* ================= HEADER ================= */}
        <div className="text-center">

          <h1 className="text-4xl font-bold sm:text-5xl">
            Explore Movies
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-gray-400">
            Search and discover your favorite movies
            from our collection.
          </p>

        </div>

        {/* ================= SEARCH ================= */}
        <div className="mx-auto mt-10 w-full max-w-3xl">

          <div className="flex items-center rounded-xl border border-white/10 bg-[#151515] px-4 py-3 transition focus-within:border-red-500/50">

            <Search
              size={21}
              className="shrink-0 text-gray-500"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) =>
                setSearchTerm(e.target.value)
              }
              placeholder="Search movies by name..."
              className="ml-3 min-w-0 flex-1 bg-transparent text-white outline-none placeholder:text-gray-600"
            />

            {searchTerm && (
              <button
                type="button"
                onClick={clearSearch}
                aria-label="Clear search"
                className="ml-2 text-gray-500 transition hover:text-white"
              >
                <X size={20} />
              </button>
            )}

          </div>

        </div>

        {/* ================= GENRE FILTER ================= */}
        <div className="mt-8 flex items-center gap-3 overflow-x-auto pb-2">

          <SlidersHorizontal
            size={20}
            className="shrink-0 text-gray-500"
          />

          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              onClick={() => setSelectedGenre(genre)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition ${
                selectedGenre === genre
                  ? "bg-red-600 text-white"
                  : "border border-white/10 bg-[#151515] text-gray-400 hover:text-white"
              }`}
            >
              {genre}
            </button>
          ))}

        </div>

        {/* ================= RESULT INFO ================= */}
        <div className="mt-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-2xl font-bold">
              {searchTerm
                ? `Results for "${searchTerm}"`
                : selectedGenre === "All"
                  ? "All Movies"
                  : `${selectedGenre} Movies`}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {filteredMovies.length}{" "}
              {filteredMovies.length === 1
                ? "movie"
                : "movies"}{" "}
              found
            </p>
          </div>

          {(searchTerm || selectedGenre !== "All") && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedGenre("All");
              }}
              className="w-fit text-sm text-red-500 transition hover:text-red-400"
            >
              Clear filters
            </button>
          )}

        </div>

        {/* ================= MOVIE GRID ================= */}
        {filteredMovies.length > 0 ? (

          <div className="mt-6 grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredMovies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}

          </div>

        ) : (

          /* ================= NO RESULTS ================= */
          <div className="mt-10 flex min-h-87.5 flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#111] px-6 text-center">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
              <Search
                size={28}
                className="text-gray-600"
              />
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              No Movies Found
            </h2>

            <p className="mt-3 max-w-md text-gray-500">
              We couldn't find any movies matching
              your search. Try another movie name or
              genre.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchTerm("");
                setSelectedGenre("All");
              }}
              className="mt-6 rounded-lg bg-red-600 px-6 py-3 font-semibold transition hover:bg-red-700"
            >
              Show All Movies
            </button>

          </div>

        )}

      </div>

    </main>
  );
};

export default Movies;