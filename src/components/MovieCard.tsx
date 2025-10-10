import { useNavigate } from "react-router";
import { Movie } from "../types";

type MovieCardProps = {
  movie: Movie;
};

const MovieCard: React.FC<MovieCardProps> = ({ movie }: MovieCardProps) => {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(`/movie/${movie.id}`)}
      className="group relative rounded overflow-hidden bg-black/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300 cursor-pointer shadow-lg"
    >
      <div className="aspect-[2/3] w-full overflow-hidden">
        <img
          src={movie.poster}
          alt={movie.title}
          className="w-full h-68 object-cover object-center transition-opacity duration-300 group-hover:opacity-70"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
        <h3 className="text-white text-sm font-semibold mb-1 truncate text-center">
          {movie.title}
        </h3>
        <div className="flex justify-between text-xs text-gray-300 px-1">
          <span>{movie.year}</span>
          <span className="text-yellow-400 font-medium">⭐ {movie.rating}</span>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
