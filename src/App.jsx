import { createBrowserRouter, RouterProvider } from "react-router";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import Products from "./pages/Products";
import Cart from "./pages/cart/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ProductsDetails from "./pages/ProductsDetails";
import ErrorPages from "./pages/errors/ErrorPages";
import ServerError from "./pages/errors/ServerError";
import NotFound from "./pages/errors/NotFound";
import { useEffect } from "react";
import requests from "./api/apiClient";
import { useCartContext } from "./context/CartContext";
import { useDispatch } from "react-redux";
import { setCart } from "./pages/cart/cartSlice";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "home", element: <HomePage /> },
      {
        path: "products",
        children: [
          { index: true, element: <Products /> },
          { path: ":id", element: <ProductsDetails /> },
        ],
      },

      { path: "cart", element: <Cart /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "errors",
        children: [
          { index: true, element: <ErrorPages /> },
          { path: "/errors/server-error", element: <ServerError /> },
          { path: "/errors/not-found", element: <NotFound /> },
        ],
      },
      { path: "*", element: <NotFound /> },
    ],
  },
]);
function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    requests.cart
      .get()
      .then((cart) => dispatch(setCart(cart)))
      .catch((error) => console.log(error));
  }, []);
  return <RouterProvider router={router} />;
}

export default App;
