import { useEffect, useState } from "react";
import {
  Menu,
  X,
  Search,
  Film,
  User,
  LogOut,
  Heart,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  const navigate = useNavigate();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Movies", path: "/movies" },
    { name: "Genres", path: "/genres" },
    { name: "Favorites", path: "/favorites" },
  ];

  // Check logged-in user
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // Logout
  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    setIsOpen(false);
    navigate("/");
  };

  return (
    <nav className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-black/95 backdrop-blur-md">

      {/* ================= DESKTOP NAVBAR ================= */}
      <div className="grid h-16 w-full grid-cols-[1fr_auto_1fr] items-center px-6 sm:px-8 lg:px-10">

        {/* LOGO */}
        <div className="justify-self-start">
          <Link
            to="/"
            className="flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-600">
              <Film size={22} />
            </div>

            <span className="text-xl font-bold tracking-wide text-white">
              Cine<span className="text-red-500">Verse</span>
            </span>
          </Link>
        </div>

        {/* CENTER NAVIGATION */}
        <div className="hidden md:flex">
          <div className="flex items-center gap-9">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="whitespace-nowrap text-sm font-medium text-gray-300 transition duration-200 hover:text-red-500"
              >
                {link.name}
              </Link>
            ))}

          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hidden items-center justify-self-end gap-4 md:flex">

          {/* Search */}
          <Link
            to="/movies"
            aria-label="Search movies"
            className="mr-2 text-gray-300 transition duration-200 hover:scale-110 hover:text-white"
          >
            <Search size={22} />
          </Link>

          {/* ================= USER LOGGED IN ================= */}
          {user ? (
            <div className="flex items-center gap-2">

              {/* Profile */}
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-gray-300 transition hover:bg-white/5 hover:text-white"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-600">
                  <User size={17} />
                </div>

                <span className="max-w-25 truncate text-sm font-semibold">
                  {user.name}
                </span>
              </Link>

              {/* Logout */}
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/5 hover:text-red-500"
              >
                <LogOut size={17} />
                Logout
              </button>

            </div>
          ) : (

            /* ================= USER NOT LOGGED IN ================= */
            <div className="flex items-center gap-3">

              <Link
                to="/login"
                className="rounded-lg px-4 py-2 text-sm font-semibold text-gray-300 transition hover:text-white"
              >
                Sign In
              </Link>

              <Link
                to="/signup"
                className="rounded-lg bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Sign Up
              </Link>

            </div>
          )}

        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="col-start-3 justify-self-end text-gray-300 hover:text-white md:hidden"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={27} /> : <Menu size={27} />}
        </button>

      </div>

      {/* ================= MOBILE MENU ================= */}
      {isOpen && (
        <div className="border-t border-white/10 bg-black px-6 pb-6 pt-4 md:hidden">

          <div className="flex flex-col gap-2">

            {/* Navigation */}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="rounded-lg px-4 py-3 text-gray-300 transition hover:bg-white/5 hover:text-red-500"
              >
                {link.name}
              </Link>
            ))}

            {/* Search */}
            <Link
              to="/movies"
              onClick={() => setIsOpen(false)}
              className="mt-2 flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white"
            >
              <Search size={20} />
              Search Movies
            </Link>

            {user ? (
              <>
                {/* Mobile Profile */}
                <Link
                  to="/profile"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  <User size={20} />
                  {user.name}
                </Link>

                {/* Mobile Favorites */}
                <Link
                  to="/favorites"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-300 hover:bg-white/5 hover:text-red-500"
                >
                  <Heart size={20} />
                  My Favorites
                </Link>

                {/* Mobile Logout */}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-3 font-semibold text-white hover:bg-red-700"
                >
                  <LogOut size={19} />
                  Logout
                </button>
              </>
            ) : (
              <>
                {/* Mobile Sign In */}
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="mt-2 rounded-lg px-4 py-3 text-center font-semibold text-gray-300 hover:bg-white/5 hover:text-white"
                >
                  Sign In
                </Link>

                {/* Mobile Sign Up */}
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg bg-red-600 px-4 py-3 text-center font-semibold text-white hover:bg-red-700"
                >
                  Sign Up
                </Link>
              </>
            )}

          </div>

        </div>
      )}

    </nav>
  );
};

export default Navbar;