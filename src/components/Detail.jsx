import React, { useEffect } from "react";
// import { useParams } from "react-router";
import { Card } from "flowbite-react";
import { useNavigate, useParams } from "react-router";
import { api, apiKey } from "../api";
import { useDispatch, useSelector } from "react-redux";
import { SelectedMovie, UnSelectedMovie } from "../redux/action/movies";

const Detail = () => {
  const { movieId } = useParams();

  const disPatch = useDispatch();

  const MovieDetail = async () => {
    const res = await api.get(`/movie/${movieId}?api_key=${apiKey}`);
    disPatch(SelectedMovie(res.data));
  };

  useEffect(() => {
    if (movieId) {
      MovieDetail();
    }

    // return disPatch(UnSelectedMovie({}));
  }, []);

  const navigate = useNavigate();

  let movie = useSelector((state) => state.movies.movie);
  console.log(movie);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => navigate("/")}
          className="mb-8 flex items-center gap-2 px-4 py-2 bg-black text-white rounded-md hover:bg-gray-800 transition-all shadow-md"
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>Back</span>
        </button>

        {JSON.stringify(movie) == {} ? (
          <h1>Loading</h1>
        ) : (
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
            <div className="w-full md:w-2/5 lg:w-1/3">
              <img
                className="w-full h-full object-cover min-h-[400px]"
                src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                alt={movie.original_title}
              />
            </div>
            <div className="w-full md:w-3/5 lg:w-2/3 p-6 md:p-10 flex flex-col justify-between">
              <div>
                <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6">
                  {movie.original_title}
                </h1>

                {/* Badges */}
                <div className="flex flex-wrap gap-4 mb-8">
                  <div className="flex items-center gap-2 bg-yellow-50 dark:bg-yellow-900/30 px-3 py-1.5 rounded-lg border border-yellow-200 dark:border-yellow-700">
                    <i className="fa-solid fa-star text-yellow-400"></i>
                    <span className="font-bold text-yellow-700 dark:text-yellow-400">
                      {movie.vote_average?.toFixed(1)} Rating
                    </span>
                  </div>
                  <div className="flex items-center gap-2 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg border border-blue-200 dark:border-blue-700">
                    <i className="fa-solid fa-calendar text-blue-500"></i>
                    <span className="font-bold text-blue-700 dark:text-blue-400">
                      {movie.release_date}
                    </span>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-3 uppercase tracking-wider">
                    Synopsis
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                    {movie.overview}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-8 border-t border-gray-100 dark:border-gray-700">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-500 uppercase font-semibold">
                    Language
                  </p>
                  <p className="text-lg font-bold text-gray-800 dark:text-white uppercase">
                    {movie.original_language}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-500 uppercase font-semibold">
                    Popularity
                  </p>
                  <p className="text-lg font-bold text-gray-800 dark:text-white">
                    {movie.popularity?.toFixed(0)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-500 uppercase font-semibold">
                    Status
                  </p>
                  <p className="text-lg font-bold text-green-500 uppercase">
                    Released
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Detail;
