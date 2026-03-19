type Props = {
  value: string;
  onChange: (value: string) => void;
};

const SearchMovie = ({ value, onChange }: Props) => {
  return (
    <div className="w-full max-w-6xl mx-auto px-4 pt-8">
      <label className="block text-sm opacity-80 mb-2" htmlFor="movie-search">
        Rechercher un film avec son titre
      </label>
      <input
        id="movie-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Ex: Dune, Batman, Avatar..."
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500/40 ring-1 ring-gray-400"
      />
    </div>
  );
};

export default SearchMovie;
