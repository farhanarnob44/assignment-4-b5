import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2'; 

import { useGetSingleBookQuery, useCreateBorrowMutation } from '@/redux/api/baseApi';
import { useNavigate, useParams } from 'react-router';


export default function BorrowBookForm() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: bookData, isLoading: isFetchingBook, isError: isFetchError } = useGetSingleBookQuery(id as string, {
    skip: !id,
  });

  const [quantity, setQuantity] = useState<number>(1);
  const [dueDate, setDueDate] = useState<string>('');

  const [createBorrow, { isLoading: isBorrowing, isError: isBorrowError, isSuccess: isBorrowSuccess }] = useCreateBorrowMutation();


  useEffect(() => {
    if (isBorrowSuccess) {
      Swal.fire({
        title: "Success!",
        text: "Book borrowed successfully!",
        icon: "success",
        confirmButtonText: "Ok"
      }).then(() => {
        navigate('/borrowBooksSummary'); 
      });
    }
  }, [isBorrowSuccess, navigate]);

  useEffect(() => {
    if (isBorrowError) {

      const errorMessage = (isBorrowError as any)?.data?.message || 'Please try again.';
      Swal.fire({
        title: "Error!",
        text: `Failed to borrow book: ${errorMessage}`,
        icon: "error",
        confirmButtonText: "Ok"
      });
      console.error("Failed to borrow book:", isBorrowError);
    }
  }, [isBorrowError]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!id) {
      Swal.fire({
        title: "Error!",
        text: "Book ID is missing. Cannot borrow.",
        icon: "error",
        confirmButtonText: "Ok"
      });
      return;
    }

    if (quantity <= 0) {
      Swal.fire({
        title: "Invalid Quantity!",
        text: "Quantity must be at least 1.",
        icon: "warning",
        confirmButtonText: "Ok"
      });
      return;
    }

    if (!dueDate) {
      Swal.fire({
        title: "Missing Due Date!",
        text: "Due Date is required.",
        icon: "warning",
        confirmButtonText: "Ok"
      });
      return;
    }
    
    const today = new Date();
    today.setHours(0,0,0,0);
    const selectedDate = new Date(dueDate);
    if (selectedDate < today) {
      Swal.fire({
        title: "Invalid Due Date!",
        text: "Due date cannot be in the past.",
        icon: "warning",
        confirmButtonText: "Ok"
      });
      return;
    }


    createBorrow({
      book: id,
      quantity: quantity,
      dueDate: dueDate,
    });
  };

  if (isFetchingBook) {
    return <p>Loading book details...</p>;
  }

  if (isFetchError) {
    return <p className="text-red-500">Error loading book details.</p>;
  }

  if (!bookData?.book) {
    return <p className="text-red-500">Book not found.</p>;
  }

  const bookTitle = bookData.book.title;
  const bookIsbn = bookData.book.isbn;
  const availableCopies = bookData.book.copies; 

  return (
    <div className="bg-[#1D232A] mx-auto w-9/11 my-7 p-6 rounded-lg shadow-lg text-white">
      <h2 className="text-2xl font-bold mb-6 text-center">Borrow Book</h2>
      <p className="mb-2 text-center text-lg">Title: <span className="font-semibold">{bookTitle}</span></p>
      <p className="mb-4 text-center text-lg">ISBN: <span className="font-semibold">{bookIsbn}</span></p>
      <p className="mb-4 text-center text-md text-gray-400">Available Copies: {availableCopies}</p>

      <form onSubmit={handleSubmit} className="fieldset mx-auto bg-base-200 border-base-300 rounded-box w-xs border p-5">
        <label className="label">Quantity</label>
        <input 
          type="number" 
          className="input text-white" 
          value={quantity} 
          onChange={(e) => setQuantity(Number(e.target.value))} 
          min="1" 
          max={availableCopies}
        />

        <label className="label mt-4">Due Date</label>
        <input 
          type="date" 
          className="input text-white" 
          value={dueDate} 
          onChange={(e) => setDueDate(e.target.value)} 
        />
 
    

        <button type="submit" className="btn btn-neutral mt-6 w-full" disabled={isBorrowing}>
          {isBorrowing ? 'Borrowing...' : 'Submit Borrow'}
        </button>
        
        {isBorrowError && <p className="text-red-500 mt-2 text-center">Error borrowing book.</p>}
      </form>
    </div>
  );
}