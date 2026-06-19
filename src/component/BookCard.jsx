import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="bg-orange-200 shadow-lg rounded-xl p-5">
      <h3 className="text-xl font-bold">{book.title}</h3>

      <p>
        <strong>Author:</strong> {book.author}
      </p>

      <p>
        <strong>Genre:</strong> {book.genre}
      </p>

      <p>
        <strong>Rating:</strong> ⭐ {book.rating}
      </p>

      <p>
        <strong>Status:</strong> {book.status}
      </p>

      <p className="mt-2 text-gray-600">{book.description}</p>

      <div className="flex gap-3 mt-4">
        <button
          onClick={() => onEdit(book)}
          className="bg-yellow-500 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <FaEdit /> Edit
        </button>

        <button
          onClick={() => onDelete(book.id)}
          className="bg-red-500 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <MdDelete /> Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;