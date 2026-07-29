
// The shape of our state when the app starts.
export const initialState = {
  books: [],      // the array of book objects
  isLoading: true, // true while we are waiting for the API
  error: null,     // holds an error message if something goes wrong
};

// Action type names, written as constants so we never mistype a string.
export const ACTIONS = {
  FETCH_START: "FETCH_START",
  FETCH_SUCCESS: "FETCH_SUCCESS",
  FETCH_ERROR: "FETCH_ERROR",
  ADD_BOOK: "ADD_BOOK",
  UPDATE_BOOK: "UPDATE_BOOK",
  DELETE_BOOK: "DELETE_BOOK",
};

// The reducer function: (currentState, action) => newState
export function bookReducer(state, action) {
  switch (action.type) {
    case ACTIONS.FETCH_START:
      // We started loading books from the API
      return { ...state, isLoading: true, error: null };

    case ACTIONS.FETCH_SUCCESS:
      // The API gave us the books successfully
      return { ...state, isLoading: false, books: action.payload };

    case ACTIONS.FETCH_ERROR:
      // Something went wrong while loading
      return { ...state, isLoading: false, error: action.payload };


      
    case ACTIONS.ADD_BOOK:
      // Add the new book (coming from the API response) to the end of the list
      return { ...state, books: [...state.books, action.payload] };

    case ACTIONS.UPDATE_BOOK:
      // Replace the old book with the updated one, matched by id
      return {
        ...state,
        books: state.books.map((book) =>
          book.id === action.payload.id ? action.payload : book
        ),
      };

    case ACTIONS.DELETE_BOOK:
      // Remove the book whose id matches the deleted id
      return {
        ...state,
        books: state.books.filter((book) => book.id !== action.payload),
      };

    default:
      // Always keep a default case; never silently ignore unknown actions
      return state;
  }
}
