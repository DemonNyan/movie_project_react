import React from "react";
import { Link } from "react-router"; // သို့မဟုတ် react-router-dom
import { Card } from "flowbite-react";

const MovieCard = ({ movie }) => {
  return (
    <Link to={`/movies/detail/${movie.id}`} className="block h-full">
      <Card
        className="max-w-full border-none shadow-md overflow-hidden flex flex-col h-fit"
        renderImage={() => (
          <div className="relative aspect-[2/3]">
            <img
              className="w-full h-full object-cover"
              src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
              alt={movie.original_title}
            />
          </div>
        )}
      >
        <div className="flex flex-col gap-1 px-1">
          <h5 className="text-lg font-bold tracking-tight text-gray-900 dark:text-white line-clamp-1">
            {movie.original_title}
          </h5>

          <p className="text-xs text-gray-500 font-medium italic">
            {movie.release_date?.split("-")[0]}
          </p>

          <p className="text-sm font-normal text-gray-600 dark:text-gray-400 line-clamp-2 leading-snug mt-1">
            {movie.overview}
          </p>

          <div className="flex items-center mt-3 pt-2 border-t border-gray-100 dark:border-gray-700">
            <i className="fa-solid fa-star text-yellow-400 text-xs mr-1"></i>
            <span className="text-xs font-bold text-gray-700 dark:text-gray-300">
              {movie.vote_average?.toFixed(1)}
            </span>
          </div>
        </div>
      </Card>
    </Link>
  );
};

export default MovieCard;
