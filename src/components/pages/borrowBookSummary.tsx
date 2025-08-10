
import { useGetBorrowSummaryQuery } from "@/redux/api/baseApi";

interface IBorrowSummaryItem {
  book: {
    title: string;
    isbn: string;
  };
  totalQuantity: number;
  _id: string; 
}

export default function BorrowingSummary() {
  const { data, isLoading, isError: isFetchError } = useGetBorrowSummaryQuery();

  if (isLoading) {
    return <p>Loading borrowing summary...</p>;
  }

  if (isFetchError) {
    return (
      <p className="text-red-500">
        Error fetching borrowing summary. Please try again.
      </p>
    );
  }


  const summary: IBorrowSummaryItem[] = data?.data || [];

  return (
    <div
      className="mx-auto mt-5 mb-5 w-11/12 p-4 rounded-lg shadow-xl"
      style={{ backgroundColor: "#222222" }}
    >
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        Borrowed Books Summary
      </h2>

      <table className="table w-full border-collapse rounded-lg overflow-hidden">

        <thead>
          <tr className="border-b border-gray-300">
            <th className="font-semibold text-left py-3 px-4">Title</th>
            <th className="font-semibold text-left py-3 px-4">ISBN</th>
            <th className="font-semibold text-left py-3 px-4">
              Quantity Borrowed
            </th>
          </tr>
        </thead>

        <tbody>
          {summary.length > 0 ? (
            summary.map((item: IBorrowSummaryItem) => (
              <tr className="border-b border-gray-200" key={item.book.title}>
                <td className="py-2 px-4">{item.book.title}</td>
                <td className="py-2 px-4">{item.book.isbn}</td>
                <td className="py-2 px-4">{item.totalQuantity}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={3} className="text-center py-4 px-4">
                No borrowed books found.
              </td>
            </tr>
          )}
        </tbody>

        <tfoot>
          <tr>
            <td colSpan={3} className="text-center py-3 text-gray-500 text-sm">
              Summary of All Borrowed Books
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
