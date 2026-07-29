

import { useEffect, useReducer, useState } from "react";
import { bookReducer, initialState, ACTIONS } from "./reducer/bookReducer";
import { fetchBooks, createBook, updateBook, deleteBook } from "./api/bookApi";
import AddBookForm from "./components/AddBookForm/AddBookForm";
import BookList from "./components/BookList/BookList";
import "./App.css";
import { BookOpenTextIcon, LucideBookOpen } from "lucide-react";

function App() {
  // useReducer gives us [currentState, dispatchFunction]
  const [state, dispatch] = useReducer(bookReducer, initialState);

  // Small local state just to track which book (if any) is being edited.
  // This does not need the reducer because it's temporary UI state,
  // not data that came from the server.
  const [editingBook, setEditingBook] = useState(null);

  // Load the books once, when the App first appears on screen.
  useEffect(() => {
    const loadBooks = async () => {
      dispatch({ type: ACTIONS.FETCH_START });
      try {
        const books = await fetchBooks();
        dispatch({ type: ACTIONS.FETCH_SUCCESS, payload: books });
      } catch (error) {
        dispatch({
          type: ACTIONS.FETCH_ERROR,
          payload: "Could not load books. Is json-server running?",
        });
      }
    };
    loadBooks();
  }, []); // empty array = "run this only once"

  // Called when the form is submitted (works for both add & edit)
  const handleSubmitBook = async (formValues) => {
    if (editingBook) {
      // EDIT mode: update the existing book
      const updated = await updateBook(editingBook.id, formValues);
      dispatch({ type: ACTIONS.UPDATE_BOOK, payload: updated });
      setEditingBook(null); // exit edit mode
    } else {
      // ADD mode: create a brand new book
      const created = await createBook(formValues);
      dispatch({ type: ACTIONS.ADD_BOOK, payload: created });
    }
  };

  // Called when the user clicks "Edit" on a book card
  const handleEdit = (book) => {
    setEditingBook(book);
    window.scrollTo({ top: 0, behavior: "smooth" }); // scroll up to the form
  };

  // Called when the user clicks "Cancel" while editing
  const handleCancelEdit = () => setEditingBook(null);

  // Called when the user clicks "Delete" on a book card
  const handleDelete = async (id) => {
    await deleteBook(id);
    dispatch({ type: ACTIONS.DELETE_BOOK, payload: id });
  };

  return (
    <div className="app">
      <h1 className="app__title"> <BookOpenTextIcon/> My Books</h1>

      <AddBookForm
        editingBook={editingBook}
        onSubmitBook={handleSubmitBook}
        onCancelEdit={handleCancelEdit}
      />

      <h2 className="app__subtitle">My Books</h2>

      {state.error && <p className="app__error">{state.error}</p>}

      <BookList
        books={state.books}
        isLoading={state.isLoading}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
