import { useEffect, useState, useCallback } from "react";
import { useNavigate, useParams, useLocation } from "react-router";
import { useFavorites } from "../context/FavoritesContext";
import { Movie } from "../types";

const Details: React.FC = () => {
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMovie = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`/api/movies/${id}`);

        if (!res.ok) {
          throw new Error("Failed to fetch movie details.");
        }

        const data: Movie = await res.json();

        setMovie(data);
      } catch (err) {
        setError("Could not load movie details.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchMovie();
    }
  }, [id]);

  const toggleFavorite = useCallback(() => {
    if (!movie) return;

    if (isFavorite(movie.id)) {
      removeFavorite(Number(movie.id));
    } else {
      addFavorite(movie);
    }
  }, [movie, isFavorite, removeFavorite, addFavorite]);

  const handleReturn = () => {
    if (location.state?.fromSearch) {
      const { query = "", scrollY = 0 } = location.state.fromSearch;

      navigate("/search", { state: { query, scrollY } });
    } else {
      navigate("/search");
    }
  };

  if (loading)
    return <p className="text-center text-gray-400 mt-10">Loading...</p>;
  if (error || !movie)
    return (
      <p className="text-center text-red-500 mt-10">
        {error || "Movie not found."}
      </p>
    );

  return (
    <main className="min-h-screen bg-gray-900 text-white px-6 py-10 md:py-16 lg:py-20">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12">
        <button
          onClick={handleReturn}
          className="mb-8 self-start bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded text-base font-semibold transition"
        >
          ← Return to Search
        </button>

        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full max-w-xs md:max-w-sm rounded-lg shadow-lg object-cover flex-shrink-0"
        />

        <div className="flex flex-col flex-grow">
          <h1 className="text-5xl font-bold mb-4">{movie.title}</h1>
          <p className="text-gray-400 mb-6 text-lg">
            {movie.year} &bull; {movie.genres.join(", ")} &bull; {movie.runtime}{" "}
            mins
          </p>

          <p className="mb-8 text-lg leading-relaxed">{movie.overview}</p>

          <div className="flex items-center justify-between">
            <p className="text-yellow-400 font-semibold text-xl">
              ⭐ {movie.rating}
            </p>

            <button
              onClick={toggleFavorite}
              className={`px-6 py-3 rounded text-lg font-semibold transition-colors ${
                isFavorite(movie.id)
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {isFavorite(movie.id) ? "Remove Favorite" : "Add to Favorites"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Details;
