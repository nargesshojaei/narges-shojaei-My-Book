
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookSchema } from "../../schemas/bookSchema";
import "./AddBookForm.css";

// props:

//  - editingBook: the book currently being edited (or null if adding new)
//  - onSubmitBook: function to call with the form values when submitted
//  - onCancelEdit: function to call to cancel editing mode
function AddBookForm({ editingBook, onSubmitBook, onCancelEdit }) {
  const {
    register,      // connects an <input> to react-hook-form
    handleSubmit,   // wraps our submit function with validation
    reset,          // lets us clear or pre-fill the form
    formState: { errors }, // validation error messages, keyed by field name
  } = useForm({
    resolver: zodResolver(bookSchema), // <-- this is where zod plugs in
    defaultValues: { name: "", author: "", rating: "", cover: "" },
  });

  // Whenever "editingBook" changes, fill the form with that book's data.
  // When editingBook becomes null again (edit cancelled/finished), clear it.
  useEffect(() => {
    if (editingBook) {
      reset(editingBook);
    } else {
      reset({ name: "", author: "", rating: "", cover: "" });
    }
  }, [editingBook, reset]);

  // This function only runs if validation passes.
  const onValid = (data) => {
    onSubmitBook(data);
    reset({ name: "", author: "", rating: "", cover: "" });
  };

  return (
    <form className="book-form" onSubmit={handleSubmit(onValid)}>
      <h2 className="book-form__title">
        {editingBook ? "Edit Book" : "Add New Book"}
      </h2>

      <div className="book-form__grid">
        <div className="book-form__field">
          <label>Book Name</label>
          <input placeholder="Enter book name" {...register("name")} />
          {errors.name && <span className="book-form__error">{errors.name.message}</span>}
        </div>

        <div className="book-form__field">
          <label>Author</label>
          <input placeholder="Enter author name" {...register("author")} />
          {errors.author && <span className="book-form__error">{errors.author.message}</span>}
        </div>

        <div className="book-form__field">
          <label>Rating (1-5)</label>
          <input
            type="number"
            step="0.1"
            min="1"
            max="5"
            placeholder="Enter rating"
            {...register("rating")}
          />
          {errors.rating && <span className="book-form__error">{errors.rating.message}</span>}
        </div>

        <div className="book-form__field">
          <label>Cover Image URL</label>
          <input placeholder="Enter image URL" {...register("cover")} />
          {errors.cover && <span className="book-form__error">{errors.cover.message}</span>}
        </div>
      </div>

      <div className="book-form__actions">
        <button type="submit" className="btn btn--primary">
          {editingBook ? "SAVE CHANGES" : "ADD BOOK"}
        </button>
        {editingBook && (
          <button type="button" className="btn btn--outline" onClick={onCancelEdit}>
            CANCEL
          </button>
        )}
      </div>
    </form>
  );
}

export default AddBookForm;
