import { Film, Mail } from "lucide-react";



const Footer = () => {
  return (
    <footer className="border-t border-white/10 bg-[#050505] text-white">

      {/* Main Footer */}
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-10">

        {/* Brand */}
        <div>
          <a
            href="/"
            className="flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600">
              <Film size={22} />
            </div>

            <span className="text-xl font-bold">
              Cine<span className="text-red-500">Verse</span>
            </span>
          </a>

          <p className="mt-5 max-w-sm leading-7 text-gray-500">
            Discover amazing movies, explore popular genres,
            and find your next favorite movie with CineVerse.
          </p>

          {/* Social Links */}
          <div className="mt-6 flex items-center gap-3">

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-bold text-gray-400 transition hover:border-red-500 hover:bg-red-600 hover:text-white"
            >
              FB
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-bold text-gray-400 transition hover:border-red-500 hover:bg-red-600 hover:text-white"
            >
              IG
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-bold text-gray-400 transition hover:border-red-500 hover:bg-red-600 hover:text-white"
            >
              X
            </a>

            <a
              href="#"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-xs font-bold text-gray-400 transition hover:border-red-500 hover:bg-red-600 hover:text-white"
            >
              YT
            </a>

          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold">
            Navigation
          </h3>

          <div className="mt-5 flex flex-col gap-3">

            <a
              href="/"
              className="text-gray-500 transition hover:text-red-500"
            >
              Home
            </a>

            <a
              href="/movies"
              className="text-gray-500 transition hover:text-red-500"
            >
              Movies
            </a>

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Genres
            </a>

            <a
              href="/favorites"
              className="text-gray-500 transition hover:text-red-500"
            >
              Favorites
            </a>

          </div>
        </div>

        {/* Popular Genres */}
        <div>
          <h3 className="text-lg font-semibold">
            Popular Genres
          </h3>

          <div className="mt-5 flex flex-col gap-3">

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Action
            </a>

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Comedy
            </a>

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Horror
            </a>

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Sci-Fi
            </a>

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Drama
            </a>

            <a
              href="/genres"
              className="text-gray-500 transition hover:text-red-500"
            >
              Romance
            </a>

          </div>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold">
            Stay Updated
          </h3>

          <p className="mt-5 leading-7 text-gray-500">
            Get updates about new movies and trending
            content.
          </p>

          <div className="mt-5 flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-3">

            <Mail
              size={18}
              className="shrink-0 text-gray-500"
            />

            <input
              type="email"
              placeholder="Your email"
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-gray-600"
            />

          </div>

          <button
            type="button"
            className="mt-3 w-full rounded-lg bg-red-600 px-4 py-3 text-sm font-semibold transition hover:bg-red-700"
          >
            Subscribe
          </button>
        </div>

      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">

        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-gray-600 sm:px-8 md:flex-row lg:px-10">

          <p>
            © 2026 CineVerse. All rights reserved.
          </p>

          <div className="flex items-center gap-5">

            <a
              href="#"
              className="transition hover:text-gray-300"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="transition hover:text-gray-300"
            >
              Terms of Use
            </a>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;