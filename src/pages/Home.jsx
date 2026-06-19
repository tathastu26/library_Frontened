import { useState } from "react";
import Navbar from "../component/Navbar";
import BookForm from "../component/BookForm";
import BookCard from "../component/BookCard";

function Home() {
  const [books, setBooks] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [editingBook, setEditingBook] = useState(null);

  const addBook = (book) => {
    const newBook = {
      ...book,
      id: Date.now(),
    };

    setBooks([...books, newBook]);
  };

  const updateBook = (updatedBook) => {
    setBooks(
      books.map((book) =>
        book.id === updatedBook.id ? updatedBook : book
      )
    );

    setEditingBook(null);
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      <div className="max-w-7xl mx-auto p-5">

        <BookForm
          addBook={addBook}
          updateBook={updateBook}
          editingBook={editingBook}
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">
          {filteredBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onEdit={setEditingBook}
              onDelete={deleteBook}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default Home;