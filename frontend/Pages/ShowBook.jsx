import React, { useEffect, useState } from 'react';
import BackButton from '../Components/BackButton';
import Spinner from '../Components/Spinner';
import axios from 'axios';
import { useParams } from 'react-router-dom';

export default function ShowBook() {
  const [book, setBook] = useState({});
  const [loading, setLoading] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:5000/books/${id}`)
      .then((response) => {
        setBook(response.data.book);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, [id]);

  const containerStyle = {
    maxWidth: '700px',
    margin: '50px auto',
    padding: '30px',
    borderRadius: '16px',
    background: "rgba(255, 255, 255)",
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    transition: 'transform 0.2s ease-in-out',
  };

  const headingStyle = {
    textAlign: 'center',
    fontSize: '32px',
    fontWeight: '700',
    marginBottom: '25px',
    color: '#2a9d8f',
    letterSpacing: '1px',
    textShadow: '1px 1px 2px rgba(0,0,0,0.1)',
  };

  const detailStyle = {
    fontSize: '18px',
    margin: '12px 0',
    color: '#444',
    padding: '10px',
    borderBottom: '1px solid #eee',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const labelStyle = {
    fontWeight: '600',
    color: '#264653',
  };

  const valueStyle = {
    color: '#1d3557',
    fontStyle: 'italic',
  };

  return (
    <div style={containerStyle}>
      <BackButton />
      {loading ? (
        <Spinner />
      ) : (
        <>
          <h1 style={headingStyle}>📖 Book Details</h1>
          <div style={detailStyle}>
            <span style={labelStyle}>Name:</span>
            <span style={valueStyle}>{book.title}</span>
          </div>
          <div style={detailStyle}>
            <span style={labelStyle}>Author:</span>
            <span style={valueStyle}>{book.author}</span>
          </div>
          <div style={detailStyle}>
            <span style={labelStyle}>Publish Year:</span>
            <span style={valueStyle}>{book.publishYear}</span>
          </div>
          <div style={detailStyle}>
            <span style={labelStyle}>Created at:</span>
            <span style={valueStyle}>
              {book.createdAt ? new Date(book.createdAt).toLocaleString() : 'N/A'}
            </span>
          </div>
        </>
      )}
    </div>
  );
}
