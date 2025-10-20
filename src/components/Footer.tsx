import React from "react";
import { Instagram, Mail, Phone, MessageCircle, Music } from "lucide-react";

const Footer: React.FC = () => {
    return (
        <footer className="bg-[#FFF8E1] text-black py-16 px-6 md:px-16 border-t border-gray-200">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

                <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                        <img
                            src="/logo.png"
                            alt="Perfect Pretence Logo"
                            className="w-8 h-8"
                        />
                        <h2 className="text-lg font-semibold text-black">Perfect Pretence</h2>
                    </div>
                    <p className="text-gray-700 text-sm leading-relaxed">
                        The Legit Fake Wedding Party where love, creativity, and fun meet.
                        Experience Lagos' most talked-about social experiment in style.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-4 text-[#FFA500]">Quick Links</h3>
                    <ul className="space-y-3 text-gray-700">
                        <li><a href="#home" className="hover:text-[#FFA500] transition">Home</a></li>
                        <li><a href="#about" className="hover:text-[#FFA500] transition">About</a></li>
                        <li><a href="#partnership" className="hover:text-[#FFA500] transition">Partnership</a></li>
                        <li><a href="#auditions" className="hover:text-[#FFA500] transition">Audition</a></li>
                        <li><a href="#crew" className="hover:text-[#FFA500] transition">Crew</a></li>
                        <li><a href="#tickets" className="hover:text-[#FFA500] transition">Tickets</a></li>
                        <li><a href="#contact" className="hover:text-[#FFA500] transition">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4 text-[#FFA500]">Contact</h3>
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex items-center gap-2">
                            <Mail size={18} className="text-[#FFA500]" />
                            <a href="mailto:partner@sheedaevents.com" className="hover:text-[#FFA500] transition">
                                partner@sheedaevents.com
                            </a>
                        </li>
                        <li className="flex items-center gap-2">
                            <Phone size={18} className="text-[#FFA500]" />
                            <a href="tel:+2348032392643" className="hover:text-[#FFA500] transition">
                                +234 803 239 2643
                            </a>
                        </li>
                        <li>
                            <p className="text-sm">Highpoint Event Centre, Ikeja</p>
                        </li>
                    </ul>
                </div>
                <div>
                    <h3 className="text-lg font-semibold mb-4 text-[#FFA500]">Follow Us</h3>
                    <div className="flex space-x-5">
                        <a href="#" className="hover:text-[#FFA500] transition"><Instagram size={22} /></a>
                        <a href="https://api.whatsapp.com/send/?phone=2348032392643&text=Hi+Sheeda+Events%21+I%27m+interested+in+starting+a+partnership+conversation+for+Perfect+Pretend&type=phone_number&app_absent=0"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#FFA500] transition">
                            <MessageCircle size={22} />
                        </a>
                        <a href="#" className="hover:text-[#FFA500] transition"><Music size={22} /></a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-300 mt-12 pt-6 text-center text-gray-600 text-sm">
                © {new Date().getFullYear()} Perfect Pretence. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;