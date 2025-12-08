// navbar
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const location = useLocation();

  const isActive = (path) =>
    location.pathname.toLowerCase().startsWith(path.toLowerCase());

  const navItems = [
    { name: "Home", link: "/homepage" },
    { name: "Focus Timer", link: "/studypage" },
    { name: "Task Manager", link: "/todo" },
    { name: "Our Blogs", link: "/blogs" },
    { name: "Login", link: "/login" },
  ];

  return (
    <>
      {/* Overlay */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileMenu(false)}
        ></div>
      )}

      <nav className="fixed top-0 left-0 w-full flex items-center justify-between px-6 h-20 z-50 bg-white shadow-md">
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-wide">
          Koritsu
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-6 items-center font-semibold text-gray-900">
          {navItems.map((item, index) => (
            <Link key={index} to={item.link}>
              <button
                className={`relative px-4 py-2 rounded-full transition-all duration-300
                  ${isActive(item.link) ? "bg-black text-white scale-105 font-bold" : "bg-white text-gray-900"}
                  hover:scale-105 hover:bg-black hover:text-white
                `}
              >
                {item.name}
              </button>
            </Link>
          ))}
        </div>

        {/* Hamburger */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="flex flex-col justify-between w-6 h-5 p-0"
          >
            <span
              className={`block h-0.5 w-full bg-gray-900 rounded-full transition-all duration-300
                ${mobileMenu ? "rotate-45 translate-y-2" : ""}`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-gray-900 rounded-full transition-all duration-300
                ${mobileMenu ? "opacity-0" : ""}`}
            ></span>
            <span
              className={`block h-0.5 w-full bg-gray-900 rounded-full transition-all duration-300
                ${mobileMenu ? "-rotate-45 -translate-y-2" : ""}`}
            ></span>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white/90 backdrop-blur-lg shadow-xl transform ${
            mobileMenu ? "translate-x-0" : "translate-x-full"
          } transition-transform duration-300 md:hidden flex flex-col items-center pt-8 gap-4 z-50`}
        >
          {/* Close Button */}
          <button
            onClick={() => setMobileMenu(false)}
            className="self-end mr-4 mt-4 text-gray-900 font-bold text-3xl hover:text-gray-700"
          >
            &times;
          </button>

          <ul className="flex flex-col gap-4 items-center font-semibold mt-6 w-full">
            {navItems.map((item, index) => (
              <li key={index} className="w-full flex justify-center">
                <Link to={item.link} onClick={() => setMobileMenu(false)}>
                  <span
                    className={`block px-3 py-2 rounded-full border-2 border-gray-900 text-sm
                      ${
                        isActive(item.link)
                          ? "bg-black text-white scale-105 shadow-md"
                          : "bg-white text-gray-900"
                      }
                      hover:bg-black hover:text-white hover:scale-105 transition-all duration-300
                    `}
                    style={{ minWidth: "120px", maxWidth: "150px" }}
                  >
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
