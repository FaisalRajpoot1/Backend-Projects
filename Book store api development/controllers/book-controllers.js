import {Book} from "../models/book.model.js"

export const  getAllBooks = async (req , res) => {

    try {
        const allBooks =  await Book.find();
        if(allBooks.length > 0){
            res.status(200).json({
                success: true,
                message: "Books reccieved sucessfully",
                data: allBooks
            })
        }else{
            res.status(404).json({message: "No Book found in database"})
        }
        
    } catch (error) {
        res.status(500).json({message: "Error fetching books" , error: error.message})
    }
}

export const getBookById = async (req , res) => {
    try {
        const id = req.params.id;
        const book = await Book.findById(id);
        if(book){
            res.status(200).json({sucess: true , message: "Book found sucessfully" , data:book})
        }else{
            res.status(404).json({message : "Book not found with given id"})
        }
    } catch (error) {
        res.status(500).json({message: "Error fetching book by id" , error: error.message})
    }
}

export const addBook = async (req , res) => {
    try {
    const newBookFormData = req.body;
    const newBook = new Book(newBookFormData);
    await newBook.save();
    res.status(201).json({message: "Book added successfully", book: newBook});

} catch (error) {
    res.status(500).json({message: "Error adding book" , error: error.message})
}
}

export const updateByIdBook = async (req , res) => {
    try {
        const id = req.params.id;
        const book = await Book.findByIdAndUpdate(id , req.body ,{new: true})
        if(book){
            res.status(200).json({success: true , message: "Book updated sucessfully" , data:book})
        }else{
            res.status(404).json({message : "Book not found with given id"})
        }
    } catch (error) {
        res.status(500).json({message: "Error updating book" , error: error.message})
    }
}

export const deleteBookById = async (req , res) => {
    try {
        const id = req.params.id;
        const deletedBook = await Book.findByIdAndDelete(id);
        if(deletedBook){
            res.status(200).json({sucess: true , message: "Book deleted sucessfully" , data: deletedBook})
        }else{
            res.status(400).json({message : "Book not found with given id"})
        }

    } catch (error) {
        res.status(500).json({message: "Error deleting book" , error: error.message})
    }
}