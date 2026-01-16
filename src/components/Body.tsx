import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Browse from "./Browse";
import Login from "./Login";
import GptSearch from "./GptSearch";
import MovieDetails from "./MovieDetails";

function Body() {
  const appRouter = createBrowserRouter([
    { path: "/", element: <Login /> },
    { path: "/browse", element: <Browse /> },
    { path: "/browse/searchGpt", element: <GptSearch /> }, // ✅ FULL PAGE
    { path: "/browse/movie/:movieId", element: <MovieDetails /> },
  ]);

  return <RouterProvider router={appRouter} />;
}

export default Body;
