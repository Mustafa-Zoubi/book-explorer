import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function BookDetails() {
    const { id } = useParams();
    const [book, setBook] = useState(null);

    useEffect(() => {
        const fetchBookDetails = async () => {
            const response = await axios.get(`https://openlibrary.org/works/${id}.json`);
            console.log(response.data);

            setBook(response.data);
        };

        fetchBookDetails();
    }, []);

    return (
        <div className="book-details">
            <h1>{book?.title}</h1>

            {/* {book.description}

            {
                <img
                    src={`https://covers.openlibrary.org/b/id/${book.covers[0]}-L.jpg`}
                    alt={book.title}
                />
            } */}
        </div>
    );
}