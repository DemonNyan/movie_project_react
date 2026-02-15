import React, { useState } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  NavbarToggle,
  Button,
  TextInput,
} from "flowbite-react";
import { Link } from "react-router";
import { useNavigate } from "react-router";
import { api, apiKey } from "../api";
import { useDispatch } from "react-redux";
import { fetchMovies } from "../redux/action/movies";
// import Link from "next/link";

const Header = () => {
  const navigate = useNavigate();

  const [movieName, setMovieName] = useState("");
  const disPatch = useDispatch();

  const searchMovie = async () => {
    if (movieName !== "") {
      const res = await api.get(
        `https://api.themoviedb.org/3/search/movie?query=${movieName}&api_key=${apiKey} `,
      );

      disPatch(fetchMovies(res.data.results));
    } else {
      const res = await api.get(`/movie/now_playing?api_key=${apiKey}`);
      disPatch(fetchMovies(res.data.results));
    }
  };

  return (
    <div>
      <Navbar fluid style={{ background: "white" }}>
        <NavbarBrand>
          <span
            onClick={() => {
              navigate("/");
            }}
            className="self-center whitespace-nowrap text-xl text-black font-semibold dark:text-black"
          >
            Demon Movie Channel
          </span>
        </NavbarBrand>
        <div className="flex md:order-2">
          <form action="" className="flex ">
            {/* <input type="text" placeholder="Search..." /> */}
            <TextInput
              value={movieName}
              onChange={(e) => setMovieName(e.target.value)}
              placeholder="Search..."
              className="me-3"
            />
            <Button color="dark" onClick={() => searchMovie()}>
              <i className="fa-solid fa-search"></i>
            </Button>
          </form>
          <NavbarToggle />
        </div>

        <NavbarCollapse>
          <NavbarLink
            style={{ color: "black" }}
            className=" hover:text-blue-100"
            href="#"
            active
          >
            Home
          </NavbarLink>
          <NavbarLink
            style={{ color: "black" }}
            className=" hover:text-blue-100"
            href="#"
          >
            About
          </NavbarLink>
          <NavbarLink
            style={{ color: "black" }}
            className=" hover:text-blue-100"
            href="#"
          >
            Services
          </NavbarLink>
          <NavbarLink
            style={{ color: "black" }}
            className=" hover:text-blue-100"
            href="#"
          >
            Pricing
          </NavbarLink>
          <NavbarLink
            style={{ color: "black" }}
            className=" hover:text-blue-100"
            href="#"
          >
            Contact
          </NavbarLink>
        </NavbarCollapse>
      </Navbar>
    </div>
  );
};

export default Header;
