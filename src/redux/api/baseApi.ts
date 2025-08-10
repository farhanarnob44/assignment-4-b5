import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: fetchBaseQuery({ baseUrl: "https://library-backend-sage.vercel.app/api" }),
  tagTypes: ["books"],
  endpoints: (builder) => ({
    getBooks: builder.query({
      query: () => "/books",
      providesTags: ["books"],
    }),
    createBooks: builder.mutation({
      query: (booksData) => ({
        url: "/books",
        method: "POST",
        body: booksData,
      }),
    }),
    deleteBook: builder.mutation<any, string>({
      query: (bookId) => ({
        url: `/books/${bookId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["books"],
    }),
    getSingleBook: builder.query<any, string>({
     
      query: (bookId) => `/books/${bookId}`,
      providesTags: ["books"], // Tag the single book
    }),

    updateBook: builder.mutation<any, { id: string; data: Partial<any> }>({
      query: ({ id, data }) => ({
        url: `/books/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["books"],
    }),
    createBorrow: builder.mutation<
      any,
      { book: string; quantity: number; dueDate: string }
    >({
      query: (borrowData) => ({
        url: "/borrow", 
        method: "POST",
        body: borrowData,
      }),
      invalidatesTags: ["books"],
    }),

    getBorrowSummary: builder.query<any, void>({
      
      query: () => "/borrow", 
    }),
  }),
});

export const {
  useGetBooksQuery,
  useCreateBooksMutation,
  useDeleteBookMutation,
  useUpdateBookMutation,
  useGetSingleBookQuery,
  useGetBorrowSummaryQuery,
  useCreateBorrowMutation
} = baseApi;
