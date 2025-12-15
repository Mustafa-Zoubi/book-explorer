import React, { useState, useEffect } from 'react';
import axios from "axios";
import { BrowserRouter, Routes, Route, Link, Outlet } from 'react-router-dom';

export default function Books() {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        const fetchBooks = async () => {
            try {
                const response = await axios.get('https://openlibrary.org/search.json?q=programming');


                setBooks(response.data.docs);

            } catch (err) {
                console.error("Error fetching data:", err);
            }
        };

        fetchBooks();
    }, []);


    return (
        <div className="book-list">
            {books.map(book => {

                const id = book.key.split('/').pop();

                return (
                    <div key={book.key}>
                        <img
                            src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                            alt={book.title}
                        />
                        <h2>{book.title}</h2>
                        <p>{book.author_name}</p>

                        <Link to={`/books/${id}`}>
                            {book.title}
                        </Link>
                    </div>
                );
            })}
        </div>
    );
}