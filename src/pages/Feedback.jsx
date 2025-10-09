

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Feedback = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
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

  const addFeedback = () => {
    if (name.trim() && message.trim() && rating > 0) {
      const newFeedback = { name, message, rating };
      setFeedbacks([...feedbacks, newFeedback]);
      alert(`Thank you for your feedback, ${name}! 🌟`);
    
      setName("");
      setMessage("");
      setRating(0);

     
      navigate("/");
    } else {
      alert("Please fill all fields and give a rating!");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gray-800 bg-cover bg-center">
    
      <div className="absolute inset-x-0 bottom-0 top-[70px] pointer-events-none overflow-hidden z-0">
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

      <div className="absolute inset-0 bg-gray-800/70 -z-10"></div>

      <div className="p-25 text-center relative z-10">
        <h2 className="text-5xl font-bold text-blue-100 mb-10 mt-10 drop-shadow-lg">
          💬 Give Your Feedback
        </h2>

        <div className="flex flex-col items-center gap-8   mb-8">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-4 rounded w-100 bg-black text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Write your feedback..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="p-4 rounded w-100 h-24 bg-black text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <span
                key={star}
                onClick={() => setRating(star)}
                className={`text-5xl cursor-pointer ${
                  star <= rating ? "text-yellow-400" : "text-gray-500"
                }`}
              >
                ★
              </span>
            ))}
          </div>
          <button
            onClick={addFeedback}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded text-white font-semibold transition-all
             duration-300 shadow-md hover:scale-105"
          >
            Submit
          </button>
        </div>

       
       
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

export default Feedback;
