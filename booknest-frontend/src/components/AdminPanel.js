import React, { useState, useEffect } from "react";
import { getBooks, addBook, deleteBook } from "../api";

export default function AdminPanel() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [price, setPrice] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    getBooks().then(res => setBooks(res.data));
  }, []);

  const handleAdd = async () => {
    try {
      await addBook({ title, author, price }, token);
      alert("Kitap eklendi");
      window.location.reload();
    } catch {
      alert("Yetkin yok");
    }
  };

  const handleDelete = async (id) => {
    await deleteBook(id, token);
    setBooks(books.filter(b => b.id !== id));
  };

  return (
    <div>
      <h2>Admin Paneli</h2>

      <input placeholder="Başlık" onChange={e => setTitle(e.target.value)} />
      <input placeholder="Yazar" onChange={e => setAuthor(e.target.value)} />
      <input placeholder="Fiyat" onChange={e => setPrice(e.target.value)} />
      <button onClick={handleAdd}>Kitap Ekle</button>

      <hr />

      <ul>
        {books.map(book => (
          <li key={book.id}>
            {book.title} - {book.author}
            <button onClick={() => handleDelete(book.id)}>Sil</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
