import express from "express";
import {
  editBook,
  getBook,
  updateBook,
} from "../controller/book.controller.js";
import Book from "../model/book.model.js";

const router = express.Router();

// Route to get all books
router.get("/", getBook);

// Route to create a new book
router.post("/create", async (req, res) => {
  try {
    const { name, price, category, image, title,description } = req.body;
    if (!name || !price || !category || !image || !title) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBook = await Book.create({ name, price, category, image, title ,description});
    res.status(201).json({ message: "Book created successfully", book: newBook });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// Route to get a specific book for editing (based on book ID)
router.get("/editBook/:id", editBook);

// Route to update a book by its ID
router.put("/updateBook/:id", updateBook);

export default router;
