import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Typewriter with blinking cursor
function TypeWriter({ text, speed = 100 }) {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let index = 0;
    const typingInterval = setInterval(() => {
      setDisplayedText(text.slice(0, index + 1));
      index++;
      if (index === text.length) clearInterval(typingInterval);
    }, speed);

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 500);

    return () => {
      clearInterval(typingInterval);
      clearInterval(cursorInterval);
    };
  }, [text, speed]);

  return (
    <span className="whitespace-pre-wrap">
      {displayedText}
      <span className={`inline-block ml-1 ${showCursor ? "opacity-100" : "opacity-0"}`}>|</span>
    </span>
  );
}

function HomePage() {
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const features = [
    {
      title: "Blogs",
      desc: "Read articles on productivity, study tips, focus, and mental health.",
      icon: "📚",
      link: "/blogs",
    },
    {
      title: "Task Manager",
      desc: "Organize your daily tasks, set priorities and get things done.",
      icon: "✅",
      link: "/todo",
    },
    {
      title: "Focus Timer",
      desc: "Boost concentration with Pomodoro-style timers for deep focus.",
      icon: "⏱️",
      link: "/studypage",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-32 px-6 bg-white text-gray-900">
        <div className="max-w-3xl mx-auto text-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <TypeWriter text="Boost Your Productivity" speed={80} />
          </motion.h1>

          <motion.p
            className="text-lg sm:text-xl md:text-2xl mb-8"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1 }}
          >
            <TypeWriter text="Blogs, Task Manager, and Focus Timers — All in one place" speed={40} />
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
          >
            <Link
              to="/blogs"
              className="inline-block px-8 py-4 bg-gray-900 text-white font-bold rounded-full shadow-md hover:shadow-xl transition-all text-sm sm:text-base md:text-lg"
            >
              Explore Blogs
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl font-bold text-center mb-12"
        >
          Features
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="bg-white p-6 sm:p-8 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all cursor-pointer flex flex-col items-center text-center"
            >
              <motion.div
                className="text-5xl sm:text-6xl mb-4"
                whileHover={{ scale: 1.2 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {f.icon}
              </motion.div>
              <h3 className="text-xl sm:text-2xl font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-600 mb-4 sm:mb-5">{f.desc}</p>
              <Link
                to={f.link}
                className="px-5 py-2 text-sm sm:text-base border-2 border-gray-900 rounded-full font-semibold hover:bg-gray-900 hover:text-white transition-all"
              >
                Go
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 px-6 bg-gray-100 text-gray-900 text-center">
        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-6"
        >
          <TypeWriter text="Start Improving Your Day Now" speed={60} />
        </motion.h2>
        <Link
          to="/todo"
          className="inline-block px-8 py-4 bg-gray-900 text-white font-bold rounded-full shadow-md hover:shadow-xl transition-all text-sm sm:text-base md:text-lg"
        >
          Open Task Manager
        </Link>
      </section>
    </div>
  );
}

export default HomePage;
