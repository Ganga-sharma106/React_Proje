
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 

const Login = ({ onClose }) => {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });
  const [bubbles, setBubbles] = useState([]);
  const navigate = useNavigate(); 

 
  useEffect(() => {
    const newBubbles = Array.from({ length: 30 }).map(() => ({
      size: Math.random() * 10 + 10,
      left: Math.random() * 100,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.5,
      borderRadius: Math.random() * 50 + 50,
    }));
    setBubbles(newBubbles);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Welcome ${formData.name}! 🎉`);
    setFormData({ name: "", phone: "", email: "" });
    onClose();
    setTimeout(() => {
      navigate("/"); 
    }, 200);
  };

  return (
    <div className="fixed inset-0 flex justify-center items-center z-50">
     
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {bubbles.map((b, i) => (
          <div
            key={i}
            className="absolute bg-white"
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: `${b.left}%`,
              bottom: `-${b.size}px`,
              opacity: b.opacity,
              borderRadius: `${b.borderRadius}%`,
              animation: `floatUp ${b.duration}s linear infinite`,
              animationDelay: `${b.delay}s`,
            }}
          />
        ))}
      </div>

     
      <div className="absolute inset-0 bg-gray-800 bg-opacity-60 -z-10"></div>

     
      <div className="bg-gray-900 p-10 rounded-2xl shadow-lg w-[400px] relative z-10">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-white text-2xl hover:text-red-200"
        >
          ✕
        </button>

        <h2 className="text-3xl text-white font-semibold mb-6 text-center">Login</h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div>
            <label className="block text-white mb-2 font-medium">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-white mb-2 font-medium">Phone Number</label>
            <input
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-white mb-2 font-medium">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-gray-800 text-white border border-gray-600 focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            className="bg-blue-500 text-white px-6 py-3 mt-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200 block mx-auto"
          >
            Login
          </button>
        </form>
      </div>

     
      <style jsx>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0);
            opacity: 0.2;
          }
          50% {
            opacity: 0.8;
          }
          100% {
            transform: translateY(-120vh);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
};

export default Login;
