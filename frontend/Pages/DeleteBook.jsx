import React, { useState } from 'react'
import BackButton from '../Components/BackButton'
import Spinner from '../Components/Spinner'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

export default function DeleteBook() {
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const { id } = useParams()

  const handleDeleteBook = () => {
    setLoading(true)
    axios.delete(`http://localhost:5000/books/${id}`)
      .then(() => {
        setLoading(false)
        navigate("/")
      })
      .catch((error) => {
        console.log(error)
        setLoading(false)
      })
  }

  // Internal styles
  const containerStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    backgroundColor: "#f0f2f5",
    fontFamily: "Segoe UI, sans-serif"
  }

  const cardStyle = {
    backgroundColor: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
    textAlign: "center",
    maxWidth: "400px",
    width: "100%"
  }

  const headingStyle = {
    fontSize: "26px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#d9534f"
  }

  const textStyle = {
    fontSize: "16px",
    marginBottom: "25px",
    color: "#555"
  }

  const buttonStyle = {
    padding: "12px 20px",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "all 0.3s ease",
    margin: "0 10px"
  }

  const yesButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#d9534f",
    color: "white"
  }

  const noButtonStyle = {
    ...buttonStyle,
    backgroundColor: "#6c757d",
    color: "white"
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <BackButton />
        <h1 style={headingStyle}>Delete Book</h1>

        {loading ? (
          <Spinner />
        ) : (
          <div>
            <p style={textStyle}>Are you sure you want to delete this book?</p>
            <div>
              <button
                style={yesButtonStyle}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#c9302c"}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#d9534f"}
                onClick={handleDeleteBook}
              >
                Yes, Delete
              </button>
              <button
                style={noButtonStyle}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = "#5a6268"}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = "#6c757d"}
                onClick={() => navigate("/")}
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
