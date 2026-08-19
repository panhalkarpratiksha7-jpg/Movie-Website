import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import Genres from "./pages/Genres";
import MovieDetails from "./pages/MovieDetails";
import Favorites from "./pages/Favorites";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/movies" element={<Movies />} />

        <Route path="/genres" element={<Genres />} />

        <Route path="/movies/:id" element={<MovieDetails />} />

        <Route path="/favorites" element={<Favorites />} />

        <Route path="/login" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        <Route path="/profile" element={<Profile />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;