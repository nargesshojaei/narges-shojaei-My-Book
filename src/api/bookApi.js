
import axios from "axios";

// The base address of our fake backend.
// If you deploy a real backend one day, this is the only line you change.
const BASE_URL = "http://localhost:3001/books";

// GET all books
export const fetchBooks = async () => {
  const response = await axios.get(BASE_URL);
  return response.data; // axios puts the real data inside "response.data"
};

// POST a new book
export const createBook = async (book) => {
  const response = await axios.post(BASE_URL, book);
  return response.data;
};

// PUT (update) an existing book by id
export const updateBook = async (id, book) => {
  const response = await axios.put(`${BASE_URL}/${id}`, book);
  return response.data;
};

// DELETE a book by id
export const deleteBook = async (id) => {
  await axios.delete(`${BASE_URL}/${id}`);
  return id; // we just return the id so the reducer knows what to remove
};
