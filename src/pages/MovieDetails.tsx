import { useParams } from "react-router";
import { useEffect, useState } from "react";

type MovieDetailsParams = {
  id: string;
}

function MovieDetails() {
  const { id } = useParams<MovieDetailsParams>();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function loadMovie() {
        const response = await fetch(`https://swapi.dev/api/films/${id}`);
        const movie = await response.json();
        setMovie(movie);
    }
    loadMovie();
  }, [id]);

  return  (
    <main>
      <h1>Détails du film {id}</h1>
      {movie ? "Chargé" : "Non chargé"}
    </main>
  );
}

export default MovieDetails;