import App from "@/App";
import addBooks from "@/components/pages/addBooks";
import allBooks from "@/components/pages/allBooks";
import borrowBook from "@/components/pages/borrowBook";
import borrowBookSummary from "@/components/pages/borrowBookSummary";
import updateBook from "@/components/pages/updateBook";
import ViewBook from "@/components/pages/viewBooks";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        // path: "allBooks",
        Component: allBooks,
      },
      {
        path: "addBooks",
        Component: addBooks,
      },
      {
        path: "borrowBooksSummary",
        Component: borrowBookSummary,
      },
      {
        path: "updateBook/:id",
        Component: updateBook,
      },
      {
        path: "borrowBook/:id",
        Component: borrowBook,
      },
      {
        path: "viewBook/:id",
        Component: ViewBook,
      },
    ],
  },
]);

export default router;
