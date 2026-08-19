import { Play, Info } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative flex min-h-155 items-center justify-center overflow-hidden bg-black pt-16">

      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=2000&q=80"
          alt="Cinema background"
          className="h-full w-full object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/70" />

        {/* Gradient */}
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/50 to-black/60" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 mx-auto flex w-full justify-center px-6 py-20 text-center sm:px-8 lg:px-10">

        <div className="max-w-3xl">

          {/* Small Label */}
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-red-500">
            Welcome to CineVerse
          </p>

          {/* Title */}
          <h1 className="text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-7xl">
            Discover Your
            <span className="block text-red-500">
              Next Favorite Movie
            </span>
          </h1>

          {/* Description */}
          <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-300 sm:text-lg">
            Explore trending movies, discover exciting new releases,
            and find the perfect movie for your next movie night.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex justify-center gap-4">

            <button className="flex items-center gap-2 rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition duration-300 hover:scale-105 hover:bg-red-700">
              <Play size={19} fill="currentColor" />
              Watch Now
            </button>

            <button className="flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3 font-semibold text-white backdrop-blur-sm transition duration-300 hover:bg-white/20">
              <Info size={19} />
              More Info
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Hero;