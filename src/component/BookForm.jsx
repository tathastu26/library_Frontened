import { useEffect, useState } from "react";

function BookForm({ addBook, updateBook, editingBook }) {
  const [book, setBook] = useState({
    title: "",
    author: "",
    genre: "",
    rating: "",
    status: "Unread",
    description: "",
  });

  useEffect(() => {
    if (editingBook) {
      setBook(editingBook);
    }
  }, [editingBook]);

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!book.title || !book.author) return;

    if (editingBook) {
      updateBook(book);
    } else {
      addBook(book);
    }

    setBook({
      title: "",
      author: "",
      genre: "",
      rating: "",
      status: "Unread",
      description: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-orange-100 p-6 rounded-xl shadow-lg"
    >
      <h2 className="text-xl font-bold mb-4">
        {editingBook ? "Edit Book" : "Add Book"}
      </h2>

      <div className="grid md:grid-cols-2 gap-4">

        <input
          type="text"
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="genre"
          value={book.genre}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option value="">Select Genre</option>
          <option>Self Help</option>
          <option>Fiction</option>
          <option>Science</option>
          <option>Biography</option>
          <option>Technology</option>
        </select>

        <input
          type="number"
          min="1"
          max="5"
          name="rating"
          placeholder="Rating (1-5)"
          value={book.rating}
          onChange={handleChange}
          className="border p-2 rounded"
        />

        <select
          name="status"
          value={book.status}
          onChange={handleChange}
          className="border p-2 rounded"
        >
          <option>Read</option>
          <option>Unread</option>
        </select>

      </div>

      <textarea
        name="description"
        placeholder="Description"
        value={book.description}
        onChange={handleChange}
        rows="4"
        className="border p-2 rounded w-full mt-4"
      />

      <button
        type="submit"
        className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-green-700"
      >
        {editingBook ? "Update Book" : "Add Book"}
      </button>
    </form>
  );
}

export default BookForm;