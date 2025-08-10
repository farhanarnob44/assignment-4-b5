

import { useGetSingleBookQuery } from "@/redux/api/baseApi";
import type { IBook } from "@/types";
import { Link, useNavigate, useParams } from 'react-router';


export default function ViewBook() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data} = useGetSingleBookQuery(id as string, {
    skip: !id,
  });


  if (!data || !data.book) {
    return null;
  }

  const book: IBook = data.book;

  return (
    <div className="bg-[#1D232A] mx-auto w-10/12 my-7 p-8 rounded-lg shadow-lg text-white">
      <h2 className="text-3xl font-bold mb-6 text-center text-teal-300">Book Details</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gray-800 p-4 rounded-md shadow-md">
          <p className="text-gray-400 text-sm">Title:</p>
          <p className="text-xl font-semibold mb-2">{book.title}</p>

          <p className="text-gray-400 text-sm">Author:</p>
          <p className="text-lg mb-2">{book.author}</p>

          <p className="text-gray-400 text-sm">Genre:</p>
          <p className="text-lg mb-2">{book.genre}</p>

          <p className="text-gray-400 text-sm">ISBN:</p>
          <p className="text-lg mb-2">{book.isbn}</p>
        </div>

        <div className="bg-gray-800 p-4 rounded-md shadow-md">
          <p className="text-gray-400 text-sm">Copies Available:</p>
          <p className="text-xl font-semibold mb-2">{book.copies}</p>

          <p className="text-gray-400 text-sm">Availability Status (Boolean):</p>
          <p className={`text-lg mb-2 ${book.available ? 'text-green-400' : 'text-red-400'}`}>
            {book.available ? "True" : "False"}
          </p>

        </div>
      </div>

      <div className="bg-gray-800 p-4 rounded-md shadow-md mb-8">
        <p className="text-gray-400 text-sm">Description:</p>
        <p className="text-lg whitespace-pre-wrap">{book.description}</p> 
      </div>

      <div className="">
        <Link to="/"
          className="btn btn-primary  text-white font-bold py-2 px-4 rounded"
          onClick={() => navigate('/')}
        >
          Back to Books List
        </Link>
      </div>
    </div>
  );
}