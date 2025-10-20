import React, { useState } from "react";
import { Home, Info, Ticket, Phone, Handshake, Users, Mic } from "lucide-react";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Home", icon: <Home size={18} />, href: "#home" },
    { name: "About", icon: <Info size={18} />, href: "#about" },
    { name: "Partnership", icon: <Handshake size={18} />, href: "#partnership" },
    { name: "Audition", icon: <Mic size={18} />, href: "#auditions" },
    { name: "Crew", icon: <Users size={18} />, href: "#crew" },
    { name: "Tickets", icon: <Ticket size={18} />, href: "#tickets" },
    { name: "Contact", icon: <Phone size={18} />, href: "#contact" },
  ];

  return (
    <nav className="bg-white fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        <div className="flex items-center space-x-2">
          <img
            src="/logo.png"
            alt="Wedding Logo"
            className="w-7 h-7"
          />
          <h1 className="text-lg font-semibold text-black tracking-wide">
            Perfect Pretence
          </h1>
        </div>


        <ul className="hidden md:flex space-x-8 text-black font-medium">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="flex items-center gap-2 text-gray-800 hover:text-[#FFD700] border-b-2 border-transparent hover:border-[#FFD700] transition-all duration-300 cursor-pointer"
              >
                {item.icon}
                {item.name}
              </a>
            </li>
          ))}
        </ul>


        <button className="hidden md:block bg-[#FFA500] hover:bg-[#FFB84D] text-white font-semibold px-5 py-2 rounded-full transition">
         <a href="#tickets"> Buy Tickets</a>
        </button>


        <div className="md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-black focus:outline-none"
            aria-label="Toggle menu"
          >
            {isOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 shadow-sm">
          <ul className="flex flex-col items-center space-y-4 py-4 text-black font-medium">
            {navItems.map((item) => (
              <li key={item.name}>
                <a
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-2 border-b border-transparent hover:border-[#FFD700] pb-1 transition-all duration-300"
                >
                  {item.icon}
                  {item.name}
                </a>
              </li>
            ))}
            <li>
              <button className="bg-[#FFA500] hover:bg-[#FFB84D] text-white font-semibold px-5 py-2 rounded-full transition">
                Buy Tickets
              </button>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;