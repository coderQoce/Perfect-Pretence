
import React from "react";

const EventDetails: React.FC = () => {
    return (
        <section id="about" className="relative bg-gradient-to-br from-slate-50 to-white py-32 flex flex-col items-center text-center overflow-hidden">

            <div className="absolute top-10 left-10 w-72 h-72 bg-gradient-to-r from-[#FFD700]/10 to-[#FFA500]/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-gradient-to-l from-[#FFD700]/10 to-[#FFA500]/10 rounded-full blur-3xl animate-pulse delay-1000"></div>


            <div className="relative z-10 w-[80%]">
                  <div className="inline-flex items-center gap-2 bg-[#FFF8E1] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold mb-6">
            Event Details
          </div>
                <h2 className="text-5xl md:text-7xl font-serif font-bold text-black mb-6 tracking-tight">
                    Event <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFD700] to-[#FFA500]">Details</span>
                </h2>
                <p className="text-gray-600 text-xl md:text-2xl mb-16 max-w-3xl leading-relaxed mx-auto">
                    Join us for an unforgettable celebration of love, laughter, and timeless memories.
                </p>
            </div>


            <div className="relative z-10 flex flex-col md:flex-row justify-center items-stretch gap-8 mb-20 w-[80%] max-w-none px-4">

                <div className="flex-1 bg-white/90 backdrop-blur-xl border border-[#FFD700]/30 shadow-2xl rounded-3xl p-12 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-[#FFD700]/60 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-20 h-20 bg-gradient-to-r from-[#FFD700] to-[#FFA500] rounded-2xl flex items-center justify-center mb-6 mx-auto transform group-hover:scale-110 transition-transform duration-300">
                            <CalendarIcon />
                        </div>
                        <h3 className="text-3xl font-bold text-black mb-4">Date & Time</h3>
                        <p className="text-gray-800 text-xl font-medium mb-2">Friday, December 26, 2025</p>
                        <p className="text-[#FFA500] text-lg font-semibold">12:00 PM </p>
                    </div>
                </div>

                <div className="flex-1 bg-white/90 backdrop-blur-xl border border-[#FFA500]/30 shadow-2xl rounded-3xl p-12 transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl hover:border-[#FFA500]/60 group relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFA500]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative z-10">
                        <div className="w-20 h-20 bg-gradient-to-r from-[#FFA500] to-[#FF8C00] rounded-2xl flex items-center justify-center mb-6 mx-auto transform group-hover:scale-110 transition-transform duration-300">
                            <LocationIcon />
                        </div>
                        <h3 className="text-3xl font-bold text-black mb-4">Venue</h3>
                        <p className="text-gray-800 text-xl font-medium">Eko Convention Center</p>
                        <p className="text-[#FFA500] text-lg font-semibold">Victoria Island, Lagos</p>
                    </div>
                </div>
            </div>

            {/* <div className="relative z-10 w-[95%] md:w-[80%] h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] rounded-3xl overflow-hidden shadow-2xl mb-20 mx-4 group">
                <video
                    className="w-full h-full object-cover rounded-3xl transform group-hover:scale-105 transition-transform duration-700"
                    controls
                    poster="/images/trailer-thumbnail.jpg"
                >
                    <source src="/videos/trailer.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-500 shadow-2xl">
                        <PlayIcon />
                    </div>
                </div>
            </div> */}

            <div className="relative z-10 flex justify-center w-[80%] max-w-none px-4">
                <a
                    href="#tickets"
                    className="group relative bg-gradient-to-r from-[#FFD700] via-[#FFA500] to-[#FF8C00] 
    hover:from-[#FFA500] hover:via-[#FFD700] hover:to-[#FFA500] text-black font-bold 
    px-8 md:px-16 py-4 md:py-6 rounded-2xl text-lg md:text-2xl shadow-2xl 
    transition-all duration-500 hover:-translate-y-2 hover:shadow-3xl overflow-hidden 
    w-full md:w-auto scroll-smooth"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent 
    transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] 
    transition-transform duration-1000"></div>
                    <span className="relative z-10 flex items-center justify-center gap-3">
                        Don't Miss Out — Get Tickets Now
                        <TicketIcon />
                    </span>
                </a>
            </div>



            <div className="absolute inset-0 pointer-events-none">
                {[...Array(15)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-2 h-2 bg-gradient-to-r from-[#FFD700] to-[#FFA500] rounded-full opacity-20"
                        style={{
                            top: `${Math.random() * 100}%`,
                            left: `${Math.random() * 100}%`,
                            animation: `float ${3 + Math.random() * 4}s infinite ease-in-out ${Math.random() * 2}s`
                        }}
                    ></div>
                ))}
            </div>
        </section>
    );
};


const CalendarIcon: React.FC = () => (
    <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 4H18V2H16V4H8V2H6V4H5C3.89 4 3.01 4.9 3.01 6L3 20C3 21.1 3.89 22 5 22H19C20.1 22 21 21.1 21 20V6C21 4.9 20.1 4 19 4ZM19 20H5V10H19V20ZM19 8H5V6H19V8ZM7 12H12V17H7V12Z" fill="currentColor" />
    </svg>
);

const LocationIcon: React.FC = () => (
    <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="currentColor" />
    </svg>
);

const PlayIcon: React.FC = () => (
    <svg className="w-8 h-8 md:w-10 md:h-10 lg:w-12 lg:h-12 text-[#FFA500]" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 5V19L19 12L8 5Z" fill="currentColor" />
    </svg>
);

const TicketIcon: React.FC = () => (
    <svg className="w-5 h-5 md:w-6 md:h-6 transform group-hover:scale-110 transition-transform duration-300" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15.58 16.8L12 14.5L8.42 16.8L9.5 12.68L6.21 10L10.46 9.74L12 5.8L13.54 9.74L17.79 10L14.5 12.68L15.58 16.8ZM20 12C20 13.1 20.9 14 22 14V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V14C3.11 14 4 13.1 4 12C4 10.9 3.11 10 2 10V6C2 4.9 2.9 4 4 4H20C21.1 4 22 4.9 22 6V10C20.9 10 20 10.9 20 12Z" fill="currentColor" />
    </svg>
);

export default EventDetails;