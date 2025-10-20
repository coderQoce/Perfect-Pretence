import React, { useState, useEffect } from "react";

const images = [
  "/images/slide1.png",
  "/images/slide2.png",
  "/images/slide3.png",
];

const HeroSection: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="flex justify-center items-center bg-white mt-24">

      <div className="relative w-[98%] h-[60vh] md:h-[85vh] rounded-2xl overflow-hidden shadow-2xl">

        <div className="absolute inset-0">
          {images.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${index === current ? "opacity-100" : "opacity-0"
                }`}
            >
              <img
                src={image}
                alt={`Wedding slide ${index + 1}`}
                className="w-full h-full object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-black/40 rounded-2xl"></div>
            </div>
          ))}
        </div>

        <div className="relative z-10 flex flex-col justify-center items-center h-full text-center px-6">

          <h1 className="text-3xl md:text-6xl font-serif text-white mb-3 drop-shadow-md">
            <span className="text-[#FFD700]">The Legit Fake Wedding Party</span>
          </h1>

          <p className="text-base md:text-xl text-white/90 font-light italic max-w-xl">
            Two hearts, one love — forever bound in timeless grace.
          </p>


          <div className="mt-6 md:mt-8 flex flex-col md:flex-row gap-3 md:gap-4">

            <button className="bg-[#FFA500] hover:bg-[#FFB84D] text-black px-8 md:px-10 py-3 rounded-full font-medium text-base md:text-lg shadow-md transition">
             <a href="#tickets">Get Ticket</a>
            </button>

            <a
              href="#partnership"
              className="px-8 md:px-10 py-3 rounded-full font-medium text-base md:text-lg border border-[#FFD700] text-white bg-white/10 backdrop-blur-md hover:bg-[#FFD700]/30 hover:text-black shadow-md transition"
            >
              Partner With Us
            </a>

          </div>
        </div>

        <div className="absolute bottom-4 md:bottom-6 w-full flex justify-center gap-2 z-20">
          {images.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrent(index)}
              className={`h-2.5 md:h-3 w-2.5 md:w-3 rounded-full cursor-pointer transition-all duration-300 ${index === current
                ? "bg-[#FFD700] scale-125"
                : "bg-white/60 hover:bg-white/90"
                }`}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;