
import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom"; 

const Courses = () => {
  const courseList = [
    { name: "React Basics", duration: "2 Weeks", price: "₹499", link: "https://www.w3schools.com/REACT/default.asp" },
    { name: "HTML & CSS", duration: "1 Week", price: "₹299", link: "https://www.w3schools.com/html/" },
    { name: "JavaScript", duration: "2 Weeks", price: "₹599", link: "https://www.w3schools.com/js/" },
    { name: "Python Basics", duration: "2 Weeks", price: "₹499", link: "https://www.w3schools.com/python/" },
    { name: "JAVA", duration: "1 Week", price: "₹399", link: "https://www.w3schools.com/java/" },
    { name: "SQL Basics", duration: "2 Weeks", price: "₹349", link: "https://www.w3schools.com/sql/" },
  { name: "C Basics", duration: "2 Weeks", price: "₹499", link: "https://www.w3schools.com/c" },
    { name: "C++", duration: "1 Week", price: "₹399", link: "https://www.w3schools.com/cpp" },
    { name: "MongoDB Basics", duration: "2 Weeks", price: "₹349", link: "https://www.w3schools.com/mongodb" },
  ];

  const [bubbles, setBubbles] = useState([]);
  const [showPayment, setShowPayment] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const navigate = useNavigate(); 
  const scrollRef = useRef(null); 

  useEffect(() => {
    const newBubbles = Array.from({ length: 30 }).map(() => ({
      size: Math.random() * 10 + 10,
      left: Math.random() * 100,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.5,
    }));
    setBubbles(newBubbles);
  }, []);

  const handleCourseClick = (link) => {
    window.open(link, "_blank");
  };

  const handlePayment = (method) => {
    alert(`✅ Payment successful via ${method} for ${selectedCourse.name}!`);
    setShowPayment(false);
    setTimeout(() => {
      navigate("/");
    }, 400);
  };

  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <div className="relative flex flex-col items-center justify-center 
    text-center min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 via-purple-900 to-black">
      
    
      <div className="absolute inset-x-0 bottom-0 top-[70px] pointer-events-none overflow-hidden z-0">
        {bubbles.map((b, i) => (
          <div
            key={i}
            className="absolute bg-white rounded-full"
            style={{
              width: `${b.size}px`,
              height: `${b.size}px`,
              left: `${b.left}%`,
              bottom: `-${b.size}px`,
              animation: `floatUp ${b.duration}s linear infinite`,
              animationDelay: `${b.delay}s`,
              opacity: b.opacity,
              filter: "blur(1px)",
            }}
          />
        ))}
      </div>

      <h2 className="text-5xl font-extrabold mb-10 mt-4 text-white drop-shadow-lg z-10 tracking-wide">
        🌟 Available Courses
      </h2>

     
      <div className="relative w-full flex items-center justify-center z-10 px-4">
        <button
          onClick={scrollLeft}
          className="absolute left-0 bg-purple-700 hover:bg-purple-900 text-white p-3 rounded-full z-20"
        >
          ◀
        </button>

        <div
          ref={scrollRef}
          className="flex overflow-x-auto space-x-6 py-6 scroll-smooth scrollbar-hide w-full"
        >
          {courseList.map((course, index) => (
            <div
              key={index}
              className="flex-shrink-0 bg-white/10 backdrop-blur-md border border-white/20 shadow-xl 
                         hover:shadow-2xl hover:scale-105 transition-all duration-300 
                         text-white p-3 rounded-2xl w-56"
            >
              <h3 className="text-2xl font-semibold mb-3 text-purple-200">
                {course.name}
              </h3>
              <p className="text-gray-300 mb-1">⏳ Duration: {course.duration}</p>
              <p className="text-green-400 font-bold mb-4 text-lg">💰 {course.price}</p>

              <div className="flex flex-col space-y-1">
                <button
                  onClick={() => handleCourseClick(course.link)}
                  className="px-3 py-3 bg-purple-400 text-white rounded-lg font-semibold 
                             hover:bg-purple-700 transition-all duration-300 mx-auto block mt-4"
                >
                  View More
                </button>
                <button
                  onClick={() => {
                    setSelectedCourse(course);
                    setShowPayment(true);
                  }}
                  className="px-4 py-3 bg-orange-300 text-white rounded-lg font-semibold 
                             hover:bg-orange-400 transition-all duration-300 mx-auto block mt-4"
                >
                  Pay Now
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={scrollRight}
          className="absolute right-0 bg-purple-700 hover:bg-purple-900 text-white p-3 rounded-full z-20"
        >
          ▶
        </button>
      </div>

      {showPayment && selectedCourse && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white text-gray-900 rounded-2xl p-8 w-80 shadow-2xl animate-fadeIn">
            <h3 className="text-2xl font-bold mb-3 text-center">
              💳 Pay for {selectedCourse.name}
            </h3>
            <p className="text-center text-gray-600 mb-5">
              Course Price: <span className="font-semibold text-black">{selectedCourse.price}</span>
            </p>
            <div className="space-y-3">
              <button
                onClick={() => handlePayment("UPI")}
                className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg font-semibold"
              >
                Pay via UPI
              </button>
              <button
                onClick={() => handlePayment("Google Pay")}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-semibold"
              >
                Pay via Google Pay
              </button>
              <button
                onClick={() => handlePayment("PhonePe")}
                className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg font-semibold"
              >
                Pay via PhonePe
              </button>
              <button
                onClick={() => setShowPayment(false)}
                className="w-full bg-gray-300 hover:bg-gray-400 text-black py-2 rounded-lg font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0); opacity: 0.5; }
          100% { transform: translateY(-120vh); opacity: 0; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        /* Hide scrollbar */
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default Courses;
