import Hero from "../components/Hero";
import MovieCard from "../components/MovieCard";
import movies from "../data/movies";
import "./Home.css";

const Home = () => {
  return (
    <main className="home-page">

      <Hero />

      <section className="trending-section">

        <div className="trending-container">

          <div className="trending-heading">
            <h2>Trending Movies</h2>

            <p>
              Explore the movies everyone is watching.
            </p>
          </div>

          <div className="movie-grid">

            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
              />
            ))}

          </div>

        </div>

      </section>

    </main>
  );
};

export default Home;