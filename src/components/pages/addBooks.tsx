import Swal from 'sweetalert2'; 
import { useCreateBooksMutation } from "@/redux/api/baseApi";
import { useState, useEffect } from "react"; 

export default function AddBooks() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [isbn, setIsbn] = useState("");
  const [copies, setCopies] = useState("");
  const [availability, setAvailability] = useState("Yes"); 
  const [description, setDescription] = useState("");
  const [available, setAvailable] = useState<boolean>(true);

  const [createBook, { isLoading, isError, isSuccess }] = useCreateBooksMutation();

  useEffect(() => {
    if (isSuccess) {
      Swal.fire({
        title: "Success!",
        text: "Book added successfully!",
        icon: "success",
        confirmButtonText: "Ok"
      });

      setTitle("");
      setAuthor("");
      setGenre("");
      setIsbn("");
      setCopies("");
      setAvailability("Yes");
      setDescription("");
      setAvailable(true);
    }
  }, [isSuccess]); 


  useEffect(() => {
    if (isError) {
      Swal.fire({
        title: "Error!",
        text: "Failed to add book. Please try again.",
        icon: "error",
        confirmButtonText: "Ok"
      });
      console.error("Failed to create book:", isError); 
    }
  }, [isError]); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isAvailableBoolean = availability === "Yes" ? true : false;
    const formData = {
      title,
      author,
      genre,
      isbn,
      copies: Number(copies),
      availability: isAvailableBoolean,
      description,
      available,
    };
    createBook(formData); 
  };

  return (
    <div className="bg-[#1D232A] mx-auto w-9/11 my-7">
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
          className="btn btn-neutral mt-4"
          disabled={isLoading}
        >
          {isLoading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
}
