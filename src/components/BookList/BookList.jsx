
import BookCard from "../BookCard/BookCard";
import "./BookList.css";




// props = { books, isLoading, onEdit, onDelete }
function BookList({ books, isLoading, onEdit, onDelete }) {
  if (isLoading) {
    return <p className="book-list__message">Loading books...</p>;
  }

  if (books.length === 0) {
    return <p className="book-list__message">No books yet. Add your first one above!</p>;
  }

  return (
    <div className="book-list">
      {books.map((book) => (
        // "key" helps React keep track of each item in the list efficiently
        <BookCard key={book.id} book={book} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default BookList;
