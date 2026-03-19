import { useState, useEffect, useMemo } from "react";
import readMovie from "./api/readMovie";
import "./index.css";
import type { movie } from "./@types/movies";
import ListMovie from "./component/ListMovie";
import SearchMovie from "./component/SearchMovie";

const App = () => {
  const [movieResults, setMovieResults] = useState<movie[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    readMovie()
      .then((data) => setMovieResults(data))
      .catch((err) => console.error("Erreur readMovie():", err));
  }, []);

  const filteredMovies = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return movieResults;

    return movieResults.filter((m) => m.title.toLowerCase().includes(query));
  }, [movieResults, search]);

  return (
    <>
      <SearchMovie value={search} onChange={setSearch} />
      <ListMovie movies={filteredMovies} />
    </>
  );
};

export default App;
