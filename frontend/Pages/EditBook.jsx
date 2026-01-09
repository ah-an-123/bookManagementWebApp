import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams, useNavigate } from 'react-router-dom'
import BackButton from '../Components/BackButton'
import Spinner from '../Components/Spinner'

export default function EditBook() {
  const [loading, setLoading] = useState(false)
  const [title, setTitle] = useState("")
  const [author, setAuthor] = useState("")
  const [publishYear, setPublishYear] = useState("")
  const [book, setBook] = useState({})
  const navigate = useNavigate()
  const { id } = useParams()

  useEffect(() => {
    setLoading()
    axios.get(`http://localhost:5000/books/${id}`).then((response) => {
      setTitle(response.data.book.title)
      setAuthor(response.data.book.author)
      setPublishYear(response.data.book.publishYear)
    }).catch((error) => {
      console.log(error)
    })
    setLoading(false)
  }, [])

  const handleSaveBook = (e) => {
    e.preventDefault()
    setLoading(true)

    axios.put(`http://localhost:5000/books/${id}`, {
      title, author, publishYear
    })
      .then(() => {
        setLoading(false)
        navigate("/")
      })
      .catch(() => setLoading(false))
  }


  const pageStyle = {
    minHeight: "100vh",
    background: "white",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  }

  const cardStyle = {
    width: "100%",
    maxWidth: "520px",
    backgroundColor: "#fff",
    padding: "35px",
    borderRadius: "14px",
    boxShadow: "0 15px 35px rgba(0,0,0,0.2)"
  }

  const headingStyle = {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "26px",
    fontWeight: "700",
    color: "#333"
  }

  const inputGroup = {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
    marginBottom: "20px"
  }

  const labelStyle = {
    fontSize: "14px",
    fontWeight: "600",
    color: "#555"
  }

  const inputStyle = {
    padding: "14px",
    borderRadius: "8px",
    border: "1px solid #ddd",
    fontSize: "15px",
    outline: "none",
    transition: "0.3s",
  }

  const buttonStyle = {
    marginTop: "10px",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    transition: "transform 0.2s ease, box-shadow 0.2s ease"
  }

  return (
    <div style={pageStyle}>
      <div style={cardStyle}>
        <BackButton />
        <h1 style={headingStyle}> Edit Book</h1>

        {loading && <Spinner />}

        <form onSubmit={handleSaveBook}>
          <div style={inputGroup}>
            <label style={labelStyle}>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
              required
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Author</label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
              required
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Publish Year</label>
            <input
              type="number"
              value={publishYear}
              onChange={(e) => setPublishYear(e.target.value)}
              style={inputStyle}
              onFocus={(e) => e.target.style.borderColor = "#667eea"}
              onBlur={(e) => e.target.style.borderColor = "#ddd"}
              required
            />
          </div>

          <button
            type="submit"
            style={buttonStyle}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)"
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)"
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "translateY(0)"
              e.currentTarget.style.boxShadow = "none"
            }}
          >
            Update Book
          </button>
        </form>
      </div>
    </div>
  )
}
