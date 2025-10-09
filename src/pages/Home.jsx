
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 

const Home = () => {
  const [bubbles, setBubbles] = useState([]);
  const navigate = useNavigate(); 

  useEffect(() => {
    const newBubbles = Array.from({ length: 35 }).map(() => ({
      size: Math.random() * 15 + 10,
      left: Math.random() * 100,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.4 + 0.3,
      borderRadius: Math.random() * 40 + 60,
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-black">
     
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
              filter: "blur(2px)",
            }}
          />
        ))}
      </div>

      
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/60 z-0"></div>

      <div className="relative flex flex-col items-center justify-center text-center min-h-screen px-6 z-10 animate-fadeIn">
        <h1 className="text-6xl sm:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 drop-shadow-lg mb-6">
          Welcome to EduVerse 🌌
        </h1>

        <p className="text-gray-300 text-lg sm:text-xl max-w-2xl leading-relaxed mb-8 animate-slideUp">
          Empower your learning journey with interactive, beginner-friendly
          courses in{" "}
          <span className="text-purple-400 font-semibold">React</span>,
          <span className="text-pink-400 font-semibold"> Python</span>, and
          <span className="text-blue-400 font-semibold"> Web Development</span>.
          Let’s explore the universe of knowledge together! 🚀
        </p>

       
        <div className="flex flex-col sm:flex-row gap-4 mt-4">
          <button
            onClick={() => navigate("/courses")} 
            className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105"
          >
            🎓 Explore Courses
          </button>
          <button 
          onClick={() => navigate("/feedback")}
          className="bg-white/10 hover:bg-white/20 px-6 py-3 rounded-xl font-semibold text-purple-200 border border-white/20 shadow-md backdrop-blur-md transition-all duration-300 hover:scale-105">
            💬 Give Feedback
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
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 1.2s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Home;
