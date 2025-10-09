
import React, { useState } from "react";
import { Link } from "react-router-dom";
import Login from "../pages/Login";

const Navbar = () => {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <>
      <nav className="bg-blue-300 text-white flex justify-between items-center p-4 shadow-md fixed top-0 left-0 w-full z-50">
        <h1 className="text-2xl font-bold">EduVerse</h1>

        <div className="space-x-6">
          <Link to="/" className="hover:text-yellow-300">Home</Link>
          <Link to="/courses" className="hover:text-yellow-300">Courses</Link>
          <Link to="/feedback" className="hover:text-yellow-300">Feedback</Link>
          <Link to="/contact" className="hover:text-yellow-300">Contact</Link>
        </div>

        <button
          onClick={() => setShowLogin(true)}
          className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors duration-200"
        >
          Login
        </button>
      </nav>

  
      <div className="h-16"></div>

      {showLogin && <Login onClose={() => setShowLogin(false)} />}
    </>
  );
};

export default Navbar;
