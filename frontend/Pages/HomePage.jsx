import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Spinner from '../Components/Spinner';
import { Link } from 'react-router-dom';
import { AiOutlineEdit } from 'react-icons/ai';
import { BsInfoCircle } from 'react-icons/bs';
import { MdOutlineAddBox, MdOutlineDelete } from 'react-icons/md';
export default function HomePage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    axios
      .get('http://localhost:5000/books')
      .then((response) => {
        setBooks(response.data.books);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []); // ✅ added dependency array so it runs once

  const containerStyle = {
    maxWidth: '800px',
    margin: '20px auto',
    padding: '10px',
    fontFamily: 'Arial, sans-serif',
  };

  const cardStyle = {
    border: '1px solid #ccc',
    borderRadius: '8px',
    padding: '12px',
    marginBottom: '10px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const infoStyle = {
    flex: 1,
  };

  const iconStyle = {
    marginLeft: '10px',
    cursor: 'pointer',
  };

  const noBookStyle = {
    fontSize: '28px', fontWeight:
      'bold', color: '#e63946',
    textAlign: 'center',
    marginTop: '20px',
    letterSpacing: '1px'
  }

  return (
    <div style={containerStyle}>
      <h1>📚 Home Page</h1>

      {loading ? (
        <Spinner />
      ) : (
        <>
          <Link to="/books/create" style={{
            textDecoration: 'none',
            color: 'green',
            display: "flex",
            justifyContent: "start",
            alignItems: "center"
          }}>
            <MdOutlineAddBox size={30} /> Add New Book
          </Link>

          {books.length === 0 ? (
            <p style={noBookStyle}> 🚫 No Books Available 🚫 </p>
          ) : (
            books.map((book) => (
              <div key={book._id} style={cardStyle}>
                <div style={infoStyle}>
                  <h3>{book.title}</h3>
                  <p>Author: {book.author}</p>
                  <p>Published: {book.publishYear}</p>
                </div>
                <div>
                  <Link to={`/books/details/${book._id}`} style={iconStyle}>
                    <BsInfoCircle size={24} color="blue" />
                  </Link>
                  <Link to={`/books/edit/${book._id}`} style={iconStyle}>
                    <AiOutlineEdit size={24} color="orange" />
                  </Link>
                  <Link to={`/books/delete/${book._id}`} style={iconStyle}>
                    <MdOutlineDelete size={24} color="red" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </>
      )}
    </div>
  );


}
