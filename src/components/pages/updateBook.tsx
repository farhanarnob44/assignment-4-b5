import React, { useState, useEffect } from "react";
import Swal from "sweetalert2"; 
import {
  useGetSingleBookQuery,
  useUpdateBookMutation,
} from "@/redux/api/baseApi";
import type { IBook } from "@/types";
import { useNavigate, useParams } from "react-router";

export default function UpdateBookForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const {
    data,
    isLoading: isFetchingBook,
    isError: isFetchError,
  } = useGetSingleBookQuery(id as string, {
    skip: !id,
  });

  const [
    updateBook,
    {
      isLoading: isUpdating,
      isError: isUpdateError,
      isSuccess: isUpdateSuccess,
    },
  ] = useUpdateBookMutation();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [isbn, setIsbn] = useState("");
  const [copies, setCopies] = useState("");
  const [availability, setAvailability] = useState("Yes");
  const [description, setDescription] = useState("");
  const [available, setAvailable] = useState<boolean>(true);

 
  useEffect(() => {
    if (data?.book) {
      const bookData: IBook = data.book;
      setTitle(bookData.title || "");
      setAuthor(bookData.author || "");
      setGenre(bookData.genre || "");
      setIsbn(bookData.isbn || "");
      setCopies(bookData.copies?.toString() || "");
      setAvailability(bookData.available ? "Yes" : "No");
      setDescription(bookData.description || "");
      setAvailable(bookData.available ?? true);
    }
  }, [data]);

 
  useEffect(() => {
    if (isUpdateSuccess) {
      Swal.fire({
        title: "Updated!",
        text: "Book updated successfully!",
        icon: "success",
        confirmButtonText: "Ok",
      }).then(() => {
        navigate("/allBooks");
      });
    }
  }, [isUpdateSuccess, navigate]);

 
  useEffect(() => {
    if (isUpdateError) {
      Swal.fire({
        title: "Error!",
        text: "Failed to update book. Please try again.",
        icon: "error",
        confirmButtonText: "Ok",
      });
      console.error("Failed to update book:", isUpdateError); 
    }
  }, [isUpdateError]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isAvailabilityBoolean = availability === "Yes" ? true : false;

    const updatedFormData = {
      title,
      author,
      genre,
      isbn,
      copies: Number(copies),
      availability: isAvailabilityBoolean,
      description,
      available,
    };

    if (id) {
  
      updateBook({ id, data: updatedFormData });
    }
  };

  if (isFetchingBook) {
    return <p>Loading book data...</p>;
  }

  if (isFetchError) {
    return <p className="text-red-500">Error loading book data.</p>;
  }

  if (!data?.book) {
    return <p className="text-red-500">Book not found or data is missing.</p>;
  }
  return (
    <div className="bg-[#1D232A] mx-auto w-9/11 my-7 p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        Update Book Details
      </h2>
      <form
        onSubmit={handleSubmit}
        className="fieldset mx-auto bg-base-200 border-base-300 rounded-box w-xs border p-5"
      >
        <label className="label">Title</label>
        <input
          type="text"
          className="input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <label className="label">Author</label>
        <input
          type="text"
          className="input"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <label className="label">Genre</label>
        <input
          type="text"
          className="input"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <label className="label">ISBN</label>
        <input
          type="text"
          className="input"
          value={isbn}
          onChange={(e) => setIsbn(e.target.value)}
        />

        <label className="label">Copies</label>
        <input
          type="number"
          className="input"
          value={copies}
          onChange={(e) => setCopies(e.target.value)}
        />

        <label className="label">Description</label>
        <textarea
          className="textarea input-bordered"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <label className="label cursor-pointer">
          <span className="label-text text-white">
            Available (Boolean Flag)
          </span>
          <input
            type="checkbox"
            className="toggle toggle-primary"
            checked={available}
            onChange={(e) => setAvailable(e.target.checked)}
          />
        </label>

        <label className="label">Availability Status (Dropdown)</label>
        <select
          className="select select-bordered w-full"
          value={availability}
          onChange={(e) => setAvailability(e.target.value)}
        >
          <option value="Yes">Yes</option>
          <option value="No">No</option>
        </select>

        <button
          type="submit"
          className="btn btn-neutral mt-4 w-full"
          disabled={isUpdating}
        >
          {isUpdating ? "Updating..." : "Update Book"}
        </button>

        {isUpdateSuccess && (
          <p className="text-green-500 mt-2 text-center">
            Book updated successfully!
          </p>
        )}
        {isUpdateError && (
          <p className="text-red-500 mt-2 text-center">
            Error updating book. Please try again.
          </p>
        )}
      </form>
    </div>
  );
}
