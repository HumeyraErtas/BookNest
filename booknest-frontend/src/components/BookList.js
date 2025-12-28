import React, { useEffect, useState } from "react";
import { getBooks } from "../api";
import { Link } from "react-router-dom";

export default function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    getBooks().then(res => setBooks(res.data));
  }, []);

  return (
    <div>
      <h2>Kitap Listesi</h2>
      <ul>
        {books.map(book => (
          <li key={book.id}>
            <Link to={`/books/${book.id}`}>
              {book.title} - {book.author} - ${book.price}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
