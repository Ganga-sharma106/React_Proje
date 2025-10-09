
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom"; 

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const navigate = useNavigate(); 

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

   
    alert(`Thank you, ${formData.name}! Your message has been received.`);

  
    setFormData({ name: "", email: "", phone: "", message: "" });

    
    setTimeout(() => {
      navigate("/"); 
    }, 200);
  };

  const [bubbles, setBubbles] = useState([]);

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

     
      <div className="relative flex flex-col items-center justify-center min-h-screen text-center px-6">
        <div className="absolute inset-0 bg-gray-900 -z-10"></div>

        <h2 className="text-4xl font-bold text-white mb-6 drop-shadow-lg">
          Contact Us
        </h2>
        <p className="text-gray-300 mb-2">📧 Email: eduverse@gmail.com</p>
        <p className="text-gray-300 mb-6">📞 Phone: +91 9876543210</p>

        <form
          onSubmit={handleSubmit}
          className="bg-black/60 backdrop-blur-md border border-gray-700 rounded-xl p-6 w-full max-w-md text-left shadow-lg"
        >
          <label className="block text-gray-300 mb-2 font-semibold">
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            className="w-full p-2 rounded-lg mb-4 text-white border-2 border-blue-100"
            required
          />

          <label className="block text-gray-300 mb-2 font-semibold">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            className="w-full p-2 rounded-lg mb-4 text-white border-2 border-blue-100"
            required
          />

          <label className="block text-gray-300 mb-2 font-semibold">
            Phone Number
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Enter your number"
            className="w-full p-2 rounded-lg mb-4 text-white border-2 border-blue-100"
            required
          />

          <label className="block text-gray-300 mb-2 font-semibold">
            Message
          </label>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message..."
            rows="4"
            className="w-full p-2 rounded-lg mb-2 text-white border-2 border-blue-100"
            required
          ></textarea>

          <button
            type="submit"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold 
                       hover:bg-blue-700 transition-all duration-300 mx-auto block mt-1"
          >
            Submit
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

export default Contact;




