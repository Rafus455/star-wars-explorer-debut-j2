import "./App.scss";
import MoviesList from "./pages/MoviesList";
import CharactersList from "./pages/CharactersList";
import PlanetsList from "./pages/PlanetsList";
import Homepage from "./pages/Homepage";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import MovieDetails from "./pages/MovieDetails";

function App() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/films" element={<MoviesList />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/personnages" element={<CharactersList />} />
        <Route path="/planetes" element={<PlanetsList />} />
      </Routes>
    </>
  );
}

export default App;