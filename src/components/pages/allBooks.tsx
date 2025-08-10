import { useGetBooksQuery, useDeleteBookMutation } from "@/redux/api/baseApi";
import type { IBook } from "@/types";
import { useNavigate } from "react-router";

import Swal from "sweetalert2";

export default function AllBooks() {
  const { data, isLoading } = useGetBooksQuery({ limit: 100 });
  const [deleteBook, { isLoading: isDeleting }] = useDeleteBookMutation();

  const navigate = useNavigate();

  if (isLoading) {
    return <p>loadinggg.....</p>;
  }

  const books: IBook[] = data?.books || [];

  const handleDeleteBook = async (bookId: string) => {
    const swalResult = await Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this! The book will be permanently deleted.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "No, cancel!",
      reverseButtons: true,
      customClass: {
        confirmButton: "btn bg-red-500 border-none",
        cancelButton: "btn btn-primary mr-2",
      },
      buttonsStyling: false,
    });

    if (swalResult.isConfirmed) {
      try {
        await deleteBook(bookId).unwrap();

        Swal.fire({
          title: "Deleted!",
          text: "The book has been deleted successfully.",
          icon: "success",
          confirmButtonText: "Ok",
        });
        console.log(`Book with ID ${bookId} deleted successfully.`);
      } catch (error) {
        Swal.fire({
          title: "Error!",
          text: "Failed to delete book. Please try again.",
          icon: "error",
          confirmButtonText: "Ok",
        });
        console.error("Failed to delete book:", error);
      }
    } else if (swalResult.dismiss === Swal.DismissReason.cancel) {
      Swal.fire({
        title: "Cancelled",
        text: "The book was not deleted.",
        icon: "error",
        confirmButtonText: "Ok",
      });
    }
  };

  const handleEditBook = (bookId: string) => {
    navigate(`/updateBook/${bookId}`);
  };

  const handleBorrowBook = (bookId: string) => {
    navigate(`/borrowBook/${bookId}`);
  };

  const handleViewBook = (bookId: string) => {
    navigate(`/viewBook/${bookId}`);
  };

  return (
    <div
      className="mx-auto mt-5 mb-5 w-11/12 p-4 rounded-lg shadow-xl"
      style={{ backgroundColor: "#222222" }}
    >
      <table className="table w-full border-collapse rounded-lg overflow-hidden">
        <thead>
          <tr className="border-b border-gray-300">
            <th className="font-semibold text-left py-3 px-4">Title</th>
            <th className="font-semibold text-left py-3 px-4">Author</th>
            <th className="font-semibold text-left py-3 px-4">Genre</th>
            <th className="font-semibold text-left py-3 px-4">ISBN</th>
            <th className="font-semibold text-left py-3 px-4">Copies</th>
            <th className="font-semibold text-left py-3 px-4">Availability</th>
            <th className="font-semibold text-left py-3 px-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {books.length > 0 ? (
            books.map((book: IBook) => (
              <tr className="border-b border-gray-200" key={book._id}>
                <td className="py-2 px-4">{book.title}</td>
                <td className="py-2 px-4">{book.author}</td>
                <td className="py-2 px-4">{book.genre}</td>
                <td className="py-2 px-4">{book.isbn}</td>
                <td className="py-2 px-4">{book.copies}</td>
                <td
                  className="py-2 px-4"
                  style={{ color: book.copies ? "#9BA3AA " : "red" }}
                >
                  {book.copies ? "Yes" : "N/A"}
                </td>
                <td className="py-2 px-4 flex space-x-2">
                  <button
                    className="  text-sm btn text-white font-semibold p-1"
                    onClick={() => handleViewBook(book._id)}
                  >
                    View
                  </button>
                  <button
                    onClick={() => handleEditBook(book._id)}
                    className="bg-blue-600 text-white rounded-[4px] btn  text-sm font-semibold p-1"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleBorrowBook(book._id)}
                    className="bg-green-600 text-white btn  text-sm font-semibold p-1"
                    disabled={!book.copies}
                  >
                    Borrow
                  </button>
                  <button
                    className="bg-red-600 text-white btn text-sm font-semibold p-1"
                    onClick={() => handleDeleteBook(book._id)}
                    disabled={isDeleting}
                  >
                    {isDeleting ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={7} className="text-center py-4 px-4">
                No books found.
              </td>
            </tr>
          )}
        </tbody>

        <tr>
          <td
            colSpan={7}
            className="text-center py-3 mt-5 text-[#9BA3AA] text-sm"
          >
            A Table of Book List
          </td>
        </tr>
      </table>
    </div>
  );
}
