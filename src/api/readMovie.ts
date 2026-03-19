const readMovie = async () => {
  try {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/popular?api_key=${import.meta.env.VITE_TMDB_API_KEY}`,
    );

    if (!response.ok) {
      // Evite un crash si la clé API est absente/incorrecte.
      return [];
    }

    const data = await response.json();
    return Array.isArray(data?.results) ? data.results : [];
  } catch (err) {
    console.error("readMovie fetch error:", err);
    return [];
  }
};

export default readMovie;
