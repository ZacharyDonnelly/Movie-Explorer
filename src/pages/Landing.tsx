import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Movie } from "../types";
import MovieCard from "../components/MovieCard";

const Landing: React.FC = () => {
  const [trending, setTrending] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/movies/trending");

        if (!res.ok) {
          throw new Error("Failed to fetch currently trending movies.");
        }

        const data = await res.json();
        setTrending(data);
      } catch (err) {
        setError("Cannot load trending movies.");
      } finally {
        setLoading(false);
      }
    };

    fetchTrending();
  }, []);

  return (
    <main className="min-h-screen bg-gray-900 text-white px-4 py-12 relative">
      <button
        onClick={() => navigate("/favorites")}
        className="
    absolute top-4 right-4
    bg-blue-600 hover:bg-blue-700
    transition-colors
    px-3 py-1.5 sm:px-4 sm:py-2
    rounded
    text-xs sm:text-sm font-semibold
    shadow-lg
    z-10
    whitespace-nowrap
  "
        aria-label="Go to Favorites"
      >
        Favorites
      </button>

      <section className="max-w-5xl mx-auto text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Discover your favorite movies.
        </h1>
        <p className="text-lg mb-6 text-gray-300">
          Search, explore, and save the best movies for later.
        </p>
        <button
          onClick={() => navigate("/search")}
          className="bg-blue-600 hover:bg-blue-700 transition-colors px-6 py-3 rounded text-lg font-semibold"
        >
          Start Exploring
        </button>
      </section>

      <section className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-6">Trending Movies</h2>

        {loading && <p className="text-gray-400">Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}

        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {trending.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default Landing;
