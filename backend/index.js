// Configure dotenv
require("dotenv").config()
// Import router
const bookRouter = require("./Routes/bookStoreRoutes")
// Import database function
const connectDb = require("./utils/db")
const express = require("express")
const app = express()
const cors = require("cors")
// Middleware 
app.use(express.json())
app.use(cors())
// app.use(cors(
//     {
//         origin: "http://localhost:5173/",
//         methods: ['GET', 'POST', 'PUT', 'DELETE'],
//         allowedHeaders: ['Content-Type']
//     }
// ))
app.use(bookRouter)
app.get("/", (req, res) => {
    res.status(200).send("Welcome to our site")
})
const PORT = process.env.PORT || 5000

connectDb().then(() => {
    app.listen(PORT, () => {
        console.log("Server is running on port", PORT)
    })
})