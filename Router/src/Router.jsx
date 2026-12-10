import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import ContactPage from "./ContactPage";
import { ErrorPage } from "./ErrorPage";
import HomePage from "./HomePage";
import { LoginPage } from "./LoginPage";
import { ProductDetails } from "./ProductDetails";
import { lazy} from "react";

const ABoutPage = lazy(() => import("./ABoutPage"))

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,             // Header
    children: [
      {
        path: "/",
        element: <HomePage />,     // Header + HomePage
      },
      {
        path: "/about",            // Header + AboutPage
        element: <ABoutPage />,
      },
      {
        path: "/contact",         // Header + ContactPage
        element: <ContactPage />,
      },
    ],
  },
  {
    path: '/login',                // LoginPage
    element: <LoginPage/>
  },
  {
    path: '/product/:productId',   // Dyanamic routing
    element: <ProductDetails/>
  },
  {
    path: "*",            //   if does not find any matching url shows ErrorPage
    element: <ErrorPage />,
  },
]);

export default router;
