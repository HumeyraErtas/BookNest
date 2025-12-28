import React, { useEffect, useState } from "react";
import { getBook, addFavorite } from "../api";
import { useParams } from "react-router-dom";
import Payment from "./Payment";

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState({});
  const token = localStorage.getItem("token");

  useEffect(() => {
    getBook(id).then(res => setBook(res.data));
  }, [id]);

  const handleFavorite = async () => {
    try {
      await addFavorite(book.id, token);
      alert("Favorilere eklendi!");
    } catch (err) {
      alert("Favori eklenemedi!");
    }
  };

  return (
    <div>
      <h2>{book.title}</h2>
      <p>Yazar: {book.author}</p>
      <p>Fiyat: ${book.price}</p>
      <p>{book.description}</p>
      {token && <button onClick={handleFavorite}>Favorilere Ekle</button>}
      {token && <Payment amount={book.price} />}
    </div>
  );
}
