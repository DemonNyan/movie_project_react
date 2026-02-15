import React from "react";

import MovieCard from "./MovieCard";
import { useSelector } from "react-redux";
// import Image from "next/image";

const Movies = () => {
  let movies = [];

  movies = useSelector((state) => state.movies.movies);

  return (
    <div className="container mx-auto mt-6 px-4">
      {/* grid-rows-fr က ကတ်တွေအားလုံးကို အမြင့်ဆုံးကတ်အတိုင်း ညီသွားစေပါတယ် */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
        {movies.length > 0 ? (
          movies.map((movie) => <MovieCard key={movie.id} movie={movie} />)
        ) : (
          <h1 className="text-center col-span-full text-2xl font-bold py-10">
            There is no movie
          </h1>
        )}
      </div>
    </div>
  );
};

export default Movies;
