import React, { useEffect, useState } from "react";
import { getFavorites } from "../api";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const token = localStorage.getItem("token");

  useEffect(() => {
    getFavorites(token)
      .then(res => setFavorites(res.data))
      .catch(() => alert("Giriş yapmalısın"));
  }, [token]);

  return (
    <div>
      <h2>Favori Kitaplarım</h2>

      {favorites.length === 0 && <p>Henüz favorin yok</p>}

      <ul>
        {favorites.map(book => (
          <li key={book.id}>
            {book.title} - {book.author} - ${book.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
