import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/toursimages",
});
export const getImages = (tourId) => API.get(`/${tourId}/images`);
