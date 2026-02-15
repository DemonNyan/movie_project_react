import axios from "axios";

export const apiKey = "63a0111145f7d04c70d25c83083e4086";

export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
});
