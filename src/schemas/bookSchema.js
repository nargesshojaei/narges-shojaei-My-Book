

import { z } from "zod";



export const bookSchema = z.object({
  // name must be text, and cannot be empty
  name: z
    .string()
    .min(1, "Book name is required"),

  // author must be text, and cannot be empty
  author: z
    .string()
    .min(1, "Author is required"),

  // rating comes from an <input type="number">, so react-hook-form gives us
  // a string first. z.coerce.number() converts "4.2" -> 4.2 automatically.
  rating: z.coerce
    .number({ invalid_type_error: "Rating must be a number" })
    .min(1, "Rating must be at least 1")
    .max(5, "Rating must be at most 5"),

  // cover is optional, but if the user types something, it must be a URL
  cover: z
    .string()
    .url("Please enter a valid URL")
    .or(z.literal("")) // allow an empty string too (no cover image)
    .optional(),
});
