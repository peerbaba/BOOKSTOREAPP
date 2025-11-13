import React, { useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";

function Cards({ item, onDelete, onEdit, onAddToCart }) {
  const [isEditing, setIsEditing] = useState(false);
  const [updatedBook, setUpdatedBook] = useState({
    title: item.title,
    price: item.price,
    description: item.description || "", // Optional
    image: item.image || "", // Optional
  });
  const [loading, setLoading] = useState(false); // Track loading state for the save button

  const handleBuy = async () => {
    try {
      const confirmBuy = window.confirm(
        `Proceed to buy "${item.title}" for $${item.price}?`
      );
      if (!confirmBuy) return;

      toast.loading("Processing payment...");
      setTimeout(() => {
        toast.dismiss();
        toast.success("💳 Payment Successful! Book Purchased!");
      }, 1500);
    } catch (error) {
      toast.error("❌ Payment failed!");
    }
  };

  const handleAddToCart = async () => {
    try {
      toast.success(`🛒 "${item.title}" added to cart!`);
      if (onAddToCart) onAddToCart(item); // Optional callback
    } catch (error) {
      toast.error(error.response?.data?.message || "❌ Failed to add to cart!");
    }
  };

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete "${item.title}"?`
    );
    if (!confirmDelete) return;

    try {
      await axios.delete(`http://localhost:4001/book/${item._id}`);
      toast.success("🗑️ Book deleted successfully!");
      if (onDelete) onDelete(item._id);
    } catch (error) {
      toast.error(error.response?.data?.message || "❌ Failed to delete book!");
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUpdatedBook((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleEditSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.put(
        `http://localhost:4001/book/updateBook/${item._id}`,
        updatedBook
      );
      console.group(response, "res");
      toast.success("✏️ Book updated successfully!");
      setIsEditing(false); // Close the edit form
      if (onEdit) onEdit(item._id, updatedBook); // Optional callback for parent component
    } catch (error) {
      toast.error(error.response?.data?.message || "❌ Failed to update book!");
    } finally {
      setLoading(false); // Re-enable button
    }
  };

  return (
    <div className="mt-4 my-3 p-3">
      <div className="card w-92 bg-base-100 shadow-xl hover:scale-105 duration-200">
        <figure>
          <img
            src={item.image}
            alt="Book"
            className="h-60 w-full object-cover rounded-t-lg"
          />
        </figure>

        <div className="card-body">
          {isEditing ? (
            <form onSubmit={handleEditSubmit}>
              <div className="mb-3">
                <label className="block text-sm font-semibold">Title</label>
                <input
                  type="text"
                  name="title"
                  value={updatedBook.title}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  placeholder="Book Title"
                />
              </div>

              <div className="mb-3">
                <label className="block text-sm font-semibold">Price</label>
                <input
                  type="number"
                  name="price"
                  value={updatedBook.price}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  placeholder="Book Price"
                />
              </div>

              <div className="mb-3">
                <label className="block text-sm font-semibold">
                  Description
                </label>
                <textarea
                  name="description"
                  value={updatedBook.description}
                  onChange={handleInputChange}
                  className="textarea textarea-bordered w-full"
                  placeholder="Book Description"
                />
              </div>

              <div className="mb-3">
                <label className="block text-sm font-semibold">Image URL</label>
                <input
                  type="text"
                  name="image"
                  value={updatedBook.image}
                  onChange={handleInputChange}
                  className="input input-bordered w-full"
                  placeholder="Image URL"
                />
              </div>

              <div className="flex justify-between mt-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg"
                  disabled={loading}
                >
                  {loading ? "Saving..." : "Save"}
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 bg-gray-500 text-white rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <>
              <h2 className="card-title">
                {item.name || item.brand}
                <div className="badge badge-secondary">{item.category}</div>
              </h2>
              <div className="flex flex-wrap gap-2 justify-start">
                
                {item.description}
              </div>
              <p className="text-gray-600">{item.title}</p>

              <div className="card-actions justify-between items-center">
                <div className="badge badge-outline text-lg">${item.price}</div>

                <div className="flex flex-wrap gap-2 justify-end">
                  <button
                    onClick={handleAddToCart}
                    className="cursor-pointer px-3 py-1 rounded-full border-2 border-green-500 text-green-600 hover:bg-green-500 hover:text-white duration-200"
                  >
                    Add to Cart
                  </button>

                  <button
                    onClick={handleBuy}
                    className="cursor-pointer px-3 py-1 rounded-full border-2 border-pink-500 text-pink-600 hover:bg-pink-500 hover:text-white duration-200"
                  >
                    Buy Now
                  </button>

                  <button
                    onClick={() => setIsEditing(true)} // Open edit form
                    className="cursor-pointer px-3 py-1 rounded-full border-2 border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white duration-200"
                  >
                    Edit
                  </button>

                  <button
                    onClick={handleDelete}
                    className="cursor-pointer px-3 py-1 rounded-full border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Cards;
