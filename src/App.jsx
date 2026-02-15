import React from "react";
import "./App.css";
// import { Alert } from "flowbite-react";
import Header from "./components/Header";
import Home from "./components/Home";
import { Route, Routes } from "react-router";
import NotFound from "./components/404_NotFound";
import Detail from "./components/Detail";

const App = () => {
  return (
    <div className="">
      <Header />
      {/* <Home /> */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route path="/movies/detail/:movieId" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
};

export default App;
