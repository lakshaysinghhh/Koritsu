import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <>
      {/* Blur Overlay When Menu Opens */}
      {mobileMenu && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setMobileMenu(false)}
        ></div>
      )}

      <nav className="fixed top-0 left-0 w-full flex items-center justify-between 
                      px-6 h-20 z-50 bg-white shadow-lg">
        
        {/* Logo */}
        <h1 className="text-3xl font-extrabold text-black tracking-wide">
          Koritsu
        </h1>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-4 items-center font-semibold text-black">

          <Link to="/studypage">
            <button className="nav-btn">Focus timer</button>
          </Link>
          <Link to="/todo">
            <button className="nav-btn">Task manager</button>
          </Link>
          <Link to="/notes">
            <button className="nav-btn">Our blogs</button>
          </Link>
        
       
          <Link to="/login">
            <button className="nav-btn">Login</button>
          </Link>

        </div>

        {/* Hamburger Button */}
        <div className="md:hidden z-50">
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="focus:outline-none"
          >
            <div
              className={`w-6 h-0.5 bg-black mb-1 rounded-full transition-all duration-300 ${
                mobileMenu ? "rotate-45 translate-y-2" : ""
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-black mb-1 rounded-full transition-opacity duration-300 ${
                mobileMenu ? "opacity-0" : "opacity-100"
              }`}
            ></div>
            <div
              className={`w-6 h-0.5 bg-black rounded-full transition-all duration-300 ${
                mobileMenu ? "-rotate-45 -translate-y-2" : ""
              }`}
            ></div>
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`fixed top-0 right-0 h-full w-64 
                      bg-white/80 backdrop-blur-lg shadow-xl
                      transform ${
                        mobileMenu ? "translate-x-0" : "translate-x-full"
                      }
                      transition-transform duration-300 md:hidden 
                      flex flex-col items-center pt-24 gap-6 z-50`}
        >
          <ul className="flex flex-col gap-6 items-center font-semibold">

            {[
              { name: "Todo", link: "/todo" },
              { name: "Study", link: "/studypage" },
              { name: "Our blogs", link: "/notes" },
           
              { name: "Login", link: "/login" },
            ].map((item, index) => (
              <li key={index}>
                <Link
                  to={item.link}
                  onClick={() => setMobileMenu(false)}
                >
                  <span className="block w-36 text-center px-4 py-2 rounded-full 
                                   border-2 border-black bg-white text-black 
                                   hover:bg-black hover:text-white 
                                   transition-all duration-300 shadow-md">
                    {item.name}
                  </span>
                </Link>
              </li>
            ))}

          </ul>
        </div>
      </nav>

      {/* Custom Button Style */}
      <style>
        {`
          .nav-btn {
            padding: 8px 18px;
            border: 2px solid black;
            border-radius: 9999px;
            background: white;
            color: black;
            transition: 0.3s all;
          }
          .nav-btn:hover {
            background: black;
            color: white;
            transform: translateY(-2px);
            box-shadow: 0px 4px 8px rgba(0,0,0,0.2);
          }
        `}
      </style>
    </>
  );
}

export default Navbar;
