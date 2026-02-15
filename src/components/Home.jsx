import React, { useEffect } from "react";
import Movies from "./Movies";
import { api, apiKey } from "../api";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../redux/action/movies";
const Home = () => {
  const disPatch = useDispatch();

  const getMovies = async () => {
    const res = await api.get(`/movie/now_playing?api_key=${apiKey}`);
    disPatch(fetchMovies(res.data.results));
    // console.log(res.data.results);
  };

  useEffect(() => {
    getMovies();
  }, []);

  return (
    <div className="">
      <Movies />
    </div>
  );
};

export default Home;
