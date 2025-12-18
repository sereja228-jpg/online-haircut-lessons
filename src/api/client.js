import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:4000"
});

export const setToken = (token) => {
  api.defaults.headers.common.Authorization = `Bearer ${token}`;
  localStorage.setItem("token", token);
};

export const initToken = () => {
  const token = localStorage.getItem("token");
  if (token) setToken(token);
};
