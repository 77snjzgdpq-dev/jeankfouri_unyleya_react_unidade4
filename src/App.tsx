import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/login";
import Produtos from "./pages/produtos";
import Produto from "./pages/produtos/produto";

const router = createBrowserRouter
(
  [
    {
      path: "/",
      element: <Login />,
    },
    {
      path: "/produtos",
      element: <Produtos />,
    },
    {
      path: "/produtos/produto/:id",
      element: <Produto />,
    },
  ]
);

export default function App() 
{
  return <RouterProvider router={router} />;
}
