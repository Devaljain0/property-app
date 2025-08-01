import axios from "axios";

const API = axios.create({
  baseURL: "/api"               // proxy or relative path
});

// GET all properties
export const fetchProperties = () => API.get("/properties");

// POST new property
export const addProperty = (data) => API.post("/properties", data);
