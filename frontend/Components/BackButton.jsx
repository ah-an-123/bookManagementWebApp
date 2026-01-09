import React from 'react'
import { BsArrowLeft } from 'react-icons/bs'
import { Link } from 'react-router-dom'

export default function BackButton({ destination = "/" }) {
  const containerStyle = {
    margin: "10px",
  }

  const linkStyle = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    backgroundColor: "#f0f0f0",
    color: "#333",
    textDecoration: "none",
    fontSize: "20px",
  }
  return (
    <div style={containerStyle}>
      <Link to={destination} style={linkStyle}>
        <BsArrowLeft />
      </Link>
    </div>
  )
}
