const express = require("express");
const Book=require("../Models/bookModel")
const bookRouter = express.Router()
bookRouter.route("/").get((req, res) => {
    res.status(234).send("Welcome to book store ")
})

// Add a new book

bookRouter.post("/books",async(req,res)=>{
    try {
        if(! req.body.title||!req.body.author||!req.body.publishYear){
            return res.status(400).json({
                message:" Send all required fields:Title,Author And PublishYear"
            })
        }
        const newBook={
            title:req.body.title,
            author:req.body.author,
            publishYear:req.body.publishYear
        }
        await Book.create(newBook)
        res.status(200).json(
            {
                msg:"Book added successfully",
                newBook
            }
        )
    } catch (error) {
        res.status(500).json({
            Error:error.message
        })
    }
})

// get all books

bookRouter.get("/books",async(req,res)=>{
    try{
        const books=await Book.find({})
        res.status(200).json({
            count:books.length,
            books})
    }
    catch(error){
        res.status(500).json({
            error:error.message
        })
    }
})

// Get one book by id
bookRouter.get("/books/:id",async(req,res)=>{
    try {
        const {id}=req.params
        const book=await Book.findById(id)
        res.status(200).json({book})
    } catch (error) {
         res.status(500).json({
            error:error.message
        })
    }
})

// Update book
bookRouter.put("/books/:id",async(req,res)=>{
     try {
        if(! req.body.title||!req.body.author||!req.body.publishYear){
            return res.status(400).json({
                message:" Send all required fields:Title,Author And PublishYear"
            })
        }
        const {id}=req.params
        const result=await Book.findByIdAndUpdate(id,req.body)
        if(!result){
            res.status(404).json({
                message:"This book is not found"
            })
        }
        res.status(200).json(
            {
                msg:"Book Updated successfully",
                result
            }
        )
    } catch (error) {
        res.status(500).json({
            Error:error.message
        })
    }
})


// Delete a book

bookRouter.delete("/books/:id",async(req,res)=>{
    try {
        const {id}=req.params
        const result=await Book.findByIdAndDelete(id)
        if(!result){
            res.status(404).json({
                message:"Book not found"
            })
        }
        else{
            res.status(200).json({
                message:"Book deleted successfully"
            })
        }
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
    }
})
module.exports = bookRouter;