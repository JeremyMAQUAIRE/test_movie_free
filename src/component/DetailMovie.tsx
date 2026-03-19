import { useEffect } from "react";
import type { movie } from "../@types/movies";

type Props = {
  movie: movie | null;
  isOpen: boolean;
  onClose: () => void;
};

const formatDate = (date: string) => {
  if (!date) return "Date inconnue";

  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("fr-FR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const DetailMovie = ({ movie, isOpen, onClose }: Props) => {
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !movie) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="w-full max-w-4xl rounded-3xl border border-white/10 bg-neutral-900 text-white shadow-2xl overflow-hidden"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-label={`Détails du film ${movie.title}`}
      >
        <div className="relative p-6 sm:p-8">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 h-10 w-10 rounded-full border border-white/30 bg-white/10 text-white hover:bg-white/20 transition"
            aria-label="Fermer la fenêtre des détails"
          >
            ✕
          </button>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              {movie.poster_path ? (
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  alt={movie.title}
                  className="w-full rounded-2xl border border-white/10 object-cover"
                />
              ) : (
                <div className="aspect-2/3 w-full rounded-2xl border border-white/10 bg-black/30 flex items-center justify-center opacity-70">
                  Pas d&apos;affiche
                </div>
              )}
            </div>

            <div className="md:col-span-2 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-widest text-indigo-300/90">
                  Fiche film
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold leading-tight mt-1">
                  {movie.title}
                </h2>
                {movie.original_title &&
                movie.original_title !== movie.title ? (
                  <p className="mt-1 text-white/80">
                    Titre original : {movie.original_title}
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/60">Sortie</p>
                  <p className="font-semibold text-white">
                    {formatDate(movie.release_date)}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/60">Note</p>
                  <p className="font-semibold text-white">
                    {movie.vote_average.toFixed(1)} / 10
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/60">Votes</p>
                  <p className="font-semibold text-white">
                    {movie.vote_count.toLocaleString("fr-FR")}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/60">Popularité</p>
                  <p className="font-semibold text-white">
                    {Math.round(movie.popularity)}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/60">Langue</p>
                  <p className="font-semibold uppercase text-white">
                    {movie.original_language}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <p className="text-xs text-white/60">Contenu adulte</p>
                  <p className="font-semibold text-white">
                    {movie.adult ? "Oui" : "Non"}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="mb-2 text-xs uppercase tracking-wider text-white/70">
                  Synopsis
                </p>
                <p className="leading-relaxed text-white/90">
                  {movie.overview || "Aucun synopsis disponible pour ce film."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailMovie;
