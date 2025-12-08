import { createBrowserRouter, RouterProvider, Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Navbar from "./Navbar/Navbar";
import Login from "./login/login";
import Todo from "./Todo/Todo";
import StudyPage from "./Todo/Studypage";
import Blogs from "./Blogs/Blogs";
import BlogDetails from "./Blogs/BlogDetails";
import HomePage from "./Home/HomePage";

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        // ✅ Set HomePage as default
        { index: true, element: <HomePage /> },

        { path: "homepage", element: <HomePage /> },
        { path: "todo", element: <Todo /> },
        { path: "login", element: <Login /> },
        { path: "studypage", element: <StudyPage /> },

        // 📌 Blogs Routes
        { path: "blogs", element: <Blogs /> },
        { path: "blogs/:id", element: <BlogDetails /> },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}

function MainLayout() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <div className="mt-20 px-4">
        <Outlet />
      </div>
    </>
  );
}

export default App;
