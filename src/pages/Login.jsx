import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Film, Mail, Lock } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    const registeredUser = localStorage.getItem("registeredUser");

    if (!registeredUser) {
      setError("No account found. Please create an account first.");
      return;
    }

    const user = JSON.parse(registeredUser);

    if (email !== user.email || password !== user.password) {
      setError("Invalid email or password.");
      return;
    }

    // Save logged-in user
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: user.name,
        email: user.email,
      })
    );

    navigate("/");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050505] px-4 pt-20 text-white">

      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-md">

        {/* Logo */}
        <div className="mb-6 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-red-600">
            <Film size={28} />
          </div>
        </div>

        <h1 className="text-center text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="mt-2 text-center text-sm text-gray-400">
          Sign in to your CineVerse account
        </p>

        {/* Error */}
        {error && (
          <div className="mt-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <form
          onSubmit={handleLogin}
          className="mt-6 space-y-5"
        >

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Email
            </label>

            <div className="relative">
              <Mail
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-white outline-none placeholder:text-gray-600 focus:border-red-500"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm text-gray-300">
              Password
            </label>

            <div className="relative">
              <Lock
                size={19}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-lg border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-white outline-none placeholder:text-gray-600 focus:border-red-500"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-lg bg-red-600 py-3 font-semibold text-white transition hover:bg-red-700"
          >
            Sign In
          </button>

        </form>

        {/* Signup */}
        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="font-semibold text-red-500 hover:text-red-400"
          >
            Create Account
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;