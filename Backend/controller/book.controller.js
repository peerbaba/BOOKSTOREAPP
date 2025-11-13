import Book from "../model/book.model.js";

export const getBook = async (req, res) => {
  try {
    const book = await Book.find();
    res.status(200).json(book);
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json(error);
  }
};

export const editBook = async (req, res) => {
    console.log("eidtbook")
  try {
    let id = req.query.id;

    // Fetch the book by ID to allow editing
    const book = await Book.findOne({ _id: id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Send the book data back so the user can edit it
    res.status(200).json(book);
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json(error);
  }
};
export const updateBook = async (req, res) => {
  try {
    let id = req.params.id;

    // Find the book by ID
    const book = await Book.findOne({ _id: id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    // Update the book
    const response = await Book.updateOne(
      { _id: id },
      {
        $set: {
          name: req.body.name,
          price: req.body.price,
          category: req.body.category,
          title: req.body.title,
          image: req.body.image,
          description:req.body.description
        },
      }
    );

    // Check if any documents were modified
    if (response.nModified === 0) {
      return res.status(400).json({ message: "No changes were made to the book" });
    }

    res.status(200).json({ message: "Book updated successfully" });
  } catch (error) {
    console.log("Error: ", error);
    res.status(500).json(error);
  }
};
