import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import Navbar from "./Navbar/Navbar";
import Login from "./login/login";
import Todo from "./Todo/Todo";
import StudyPage from "./Todo/Studypage";

function App() {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,   // layout
      children: [
        {
          path: "todo",
          element: <Todo />
        },
        {
          path: "login",
          element: <Login />
        },
        {
          path:"Studypage",
          element:  <StudyPage/>
        }
      ]
    }
  ]);

  return <RouterProvider router={router} />;
}

function MainLayout() {
  return (
    <>
    
      <Navbar />
    
      <div className="mt-20 px-4">
        <Outlet />   {/* Now Outlet works */}
      </div>
    </>
  );
}

export default App;
