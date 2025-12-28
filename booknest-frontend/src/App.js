import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register";
import Login from "./components/Login";
import BookList from "./components/BookList";
import BookDetail from "./components/BookDetail";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Router>
      <nav>
        <Link to="/">Kitaplar</Link> | 
        {!token && <Link to="/register">Kayıt Ol</Link>} | 
        {!token && <Link to="/login">Giriş Yap</Link>}
      </nav>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route path="/books/:id" element={<BookDetail />} />
      </Routes>
    </Router>
  );
}
