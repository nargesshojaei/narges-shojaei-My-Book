
import { PencilLine, Trash2 } from "lucide-react";
import "./BookCard.css";



// props = { book, onEdit, onDelete }
function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="book-card">
      <img
        className="book-card__cover"
        src={book.cover || "https://via.placeholder.com/150x220?text=No+Cover"}
        alt={`Cover of ${book.name}`}
      />

      <h3 className="book-card__title">{book.name}</h3>
      <p className="book-card__author">{book.author}</p>
      <p className="book-card__rating">⭐ {book.rating}</p>

      <div className="book-card__actions">
        <button className="btn btn--outline" onClick={() => onEdit(book)}>
    
          
         <PencilLine style={{width: "20px", height: "13px"}} /> Edit
        </button>
        <button className="btn btn--danger" onClick={() => onDelete(book.id)}>
         
          <Trash2 style={{width: "20px", height: "13px"}}/>Delete
        </button>
      </div>
    </div>
  );
}

export default BookCard;
