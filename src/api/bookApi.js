
import axios from "axios";


const BASE_URL = "https://6a58b8de68601fc330e935b7.mockapi.io/mybook";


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
