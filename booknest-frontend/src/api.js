import axios from "axios";

const API_URL = "http://127.0.0.1:5000"; // Backend URL

// Auth
export const register = (username, password) =>
  axios.post(`${API_URL}/auth/register`, { username, password });

export const login = (username, password) =>
  axios.post(`${API_URL}/auth/login`, { username, password });

// Books
export const getBooks = () => axios.get(`${API_URL}/books/`);

export const getBook = (id) => axios.get(`${API_URL}/books/${id}`);

export const addFavorite = (bookId, token) =>
  axios.post(`${API_URL}/books/favorites`, { book_id: bookId }, {
    headers: { Authorization: `Bearer ${token}` }
  });
