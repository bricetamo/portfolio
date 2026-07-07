import { createBrowserRouter, Navigate, RouterProvider } from "react-router";
import Home from "./pages/main/Home";
import About from "./pages/main/About";
import NotFound from "./pages/main/errors/NotFound";
import MainLayout from "./layouts/main";

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navigate to={"home"} />,
    },
    {
      path: "",
      element: <MainLayout/>,
      children:[
        {
          path: "home",
          element: <Home/>
        },
        {
          path: "about",
          element: <About/>,
        }
      ]
    },
    {
      path: "*",
      element: <NotFound/>
    }
  ]);

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
};


export default App;
