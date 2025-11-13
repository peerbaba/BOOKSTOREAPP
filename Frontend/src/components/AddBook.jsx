import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { useLocation, useNavigate } from "react-router-dom";
const AddBook = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  const [book, setBook] = useState({
    name: "",
    price: "",
    category: "",
    image: "",
    title: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setBook({ ...book, [name]: value });
  };

  // handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    // simple validation
    if (
      !book.name ||
      !book.price ||
      !book.category ||
      !book.image ||
      !book.title ||
      !book.description
    ) {
      toast.error("Please fill all fields!");
      return;
    }

    try {
      setLoading(true);
      const { data } = await axios.post(
        "http://localhost:4001/book/create", // adjust backend route
        book,
        { withCredentials: true }
      );
      toast.success("✅ Book added successfully!");

      navigate(from, { replace: true });
      console.log("Created:", data);
      setBook({ name: "", price: "", category: "", image: "", title: "",description:"" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-blue-50">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-md rounded-xl p-8 w-full max-w-md space-y-4"
      >
        <h2 className="text-2xl font-bold text-center text-blue-700 mb-4">
          📚 Add New Book
        </h2>

        <div>
          <label className="block font-medium">Book Name</label>
          <input
            type="text"
            name="name"
            value={book.name}
            onChange={handleChange}
            placeholder="Enter book name"
            className="border w-full px-3 py-2 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="block font-medium">Price</label>
          <input
            type="number"
            name="price"
            value={book.price}
            onChange={handleChange}
            placeholder="Enter price"
            className="border w-full px-3 py-2 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="block font-medium">Category</label>
          <input
            type="text"
            name="category"
            value={book.category}
            onChange={handleChange}
            placeholder="Enter category"
            className="border w-full px-3 py-2 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="block font-medium">Title</label>
          <input
            type="text"
            name="title"
            value={book.title}
            onChange={handleChange}
            placeholder="Enter title"
            className="border w-full px-3 py-2 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>
          <div>
          <label className="block font-medium">Description</label>
          <input
            type="text"
            name="description"
            value={book.description}
            onChange={handleChange}
            placeholder="Enter description"
            className="border w-full px-3 py-2 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        <div>
          <label className="block font-medium">Image URL</label>
          <input
            type="text"
            name="image"
            value={book.image}
            onChange={handleChange}
            placeholder="Enter image URL"
            className="border w-full px-3 py-2 rounded-md focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition disabled:opacity-60"
        >
          {loading ? "Adding..." : "Add Book"}
        </button>
      </form>
    </div>
  );
};

export default AddBook;
