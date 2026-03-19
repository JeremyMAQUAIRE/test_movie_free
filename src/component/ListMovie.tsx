import { useMemo, useState } from "react";
import type { movie } from "../@types/movies";
import DetailMovie from "./DetailMovie";

type Props = {
  movies: movie[];
};

const ListMovie = ({ movies }: Props) => {
  const pageSize = 9;
  const [page, setPage] = useState(1);
  const [selectedMovie, setSelectedMovie] = useState<movie | null>(null);

  const totalPages = useMemo(
    () => Math.max(1, Math.ceil(movies.length / pageSize)),
    [movies.length],
  );

  // Clamp côté UI pour éviter de devoir faire un setState dans un effect.
  // (Si la liste rétrécit, on affiche automatiquement la dernière page valide.)
  const currentPage = Math.min(page, totalPages);

  const pageMovies = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return movies.slice(start, start + pageSize);
  }, [movies, currentPage]);

  const pageNumbers = useMemo(() => {
    const maxButtons = 7;
    if (totalPages <= maxButtons) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    // Fenêtre centrée sur la page actuelle.
    const half = Math.floor(maxButtons / 2);
    let start = Math.max(1, currentPage - half);
    let end = Math.min(totalPages, currentPage + half);

    // Ajustement pour garder ~maxButtons éléments si possible.
    const span = end - start + 1;
    if (span < maxButtons) {
      const missing = maxButtons - span;
      start = Math.max(1, start - missing);
      end = Math.min(totalPages, end + missing);
    }

    const result: Array<number | "ellipsis"> = [];
    if (start > 1) result.push(1, "ellipsis");

    for (let n = start; n <= end; n++) result.push(n);

    if (end < totalPages) result.push("ellipsis", totalPages);
    return result;
  }, [currentPage, totalPages]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6 rounded-2xl border border-white/10 bg-linear-to-r from-indigo-500/10 via-fuchsia-500/10 to-rose-500/10 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="text-2xl font-bold">Films populaires</h2>
            <p className="text-sm opacity-70">
              {movies.length} résultat{movies.length > 1 ? "s" : ""} - page{" "}
              {currentPage} / {totalPages}
            </p>
          </div>
          {movies.length > 0 ? (
            <div className="text-sm opacity-80">
              <span className="font-semibold">{pageSize}</span> films par page
            </div>
          ) : null}
        </div>
      </div>

      {movies.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <p className="opacity-80">
            Aucun film trouvé (ou clé API manquante / invalide).
          </p>
        </div>
      ) : (
        <>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pageMovies.map((m) => (
              <li
                key={m.id}
                className="group rounded-2xl border border-white/10 bg-white/5 overflow-hidden hover:bg-white/10 transition"
              >
                <button
                  type="button"
                  className="w-full h-full p-4 text-left cursor-pointer"
                  onClick={() => setSelectedMovie(m)}
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-semibold text-lg leading-snug">
                      {m.title}
                    </h3>
                  </div>

                  {m.release_date ? (
                    <p className="text-sm opacity-70 mt-1">{m.release_date}</p>
                  ) : null}

                  {m.poster_path ? (
                    <div className="mt-3 rounded-xl overflow-hidden border border-white/10 bg-black/20 aspect-2/3">
                      <img
                        src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
                        alt={m.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="mt-3 rounded-xl border border-white/10 bg-black/20 aspect-2/3 flex items-center justify-center text-sm opacity-60">
                      Pas d&apos;image
                    </div>
                  )}

                  {m.overview ? (
                    <p className="text-sm opacity-80 mt-3 max-h-14 overflow-hidden">
                      {m.overview}
                    </p>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>

          {totalPages > 1 ? (
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="text-sm opacity-70">
                {pageMovies.length} film{pageMovies.length > 1 ? "s" : ""}{" "}
                affiché
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-xl border border-white/10 bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition"
                >
                  Précédent
                </button>

                <div className="flex items-center gap-2">
                  {pageNumbers.map((n, idx) =>
                    n === "ellipsis" ? (
                      <span key={`e-${idx}`} className="px-2 opacity-60">
                        ...
                      </span>
                    ) : (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setPage(n)}
                        aria-current={currentPage === n ? "page" : undefined}
                        className={
                          currentPage === n
                            ? "px-3 py-2 rounded-xl bg-indigo-500/20 border border-indigo-500/30 font-semibold"
                            : "px-3 py-2 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 transition"
                        }
                      >
                        {n}
                      </button>
                    ),
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-xl border border-white/10 bg-white/5 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-white/10 transition"
                >
                  Suivant
                </button>
              </div>
            </div>
          ) : null}
        </>
      )}

      <DetailMovie
        movie={selectedMovie}
        isOpen={selectedMovie !== null}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
};

export default ListMovie;
