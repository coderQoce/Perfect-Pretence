import React, { useState } from "react";
import { Banknote, CheckCircle2, Copy, Check, CreditCard, Shield, Send } from "lucide-react";

const Tickets: React.FC = () => {
    const [copiedField, setCopiedField] = useState<string | null>(null);
    const [copiedAccount, setCopiedAccount] = useState<string | null>(null);
    const [hoveredTicket, setHoveredTicket] = useState<number | null>(null);

    const whatsappMessage = encodeURIComponent(
        "Hello Perfect Pretend Team 👋,\n\nI've made my payment for the event.\nHere are my details:\n\nFull Name: \nPayment Receipt: (Attach here)\n\nPlease confirm my ticket 🎟️"
    );

    const whatsappLink = `https://wa.me/2348032392643?text=${whatsappMessage}`;

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text);
        setCopiedField(field);
        setTimeout(() => setCopiedField(null), 2000);
    };

    const copyAccountNumber = () => {
        navigator.clipboard.writeText("1234567890");
        setCopiedAccount("account");
        setTimeout(() => setCopiedAccount(null), 2000);
    };

    const ticketOptions = [
        {
            name: "Regular Ticket",
            price: "₦15,000",
            description: "Access to the main event, including all performances and activities.",
            features: ["Main event access", "All performances", "Event activities", "General seating", "Commemorative gift"]
        },
        {
            name: "VIP Ticket",
            price: "₦30,000",
            description: "Exclusive VIP access with premium seating, complimentary drinks, and a meet-and-greet.",
            features: ["Premium seating", "Complimentary drinks", "Meet & greet", "VIP lounge access", "Priority entry", "VIP gift package"]
        },
        {
            name: "Vendor Pass",
            price: "₦50,000",
            description: "Showcase your products or services at the event with dedicated vendor space.",
            features: ["Dedicated vendor space", "Brand exposure", "Networking opportunities", "Power access", "Promotional materials inclusion"]
        }
    ];

    return (
        <section id="tickets" className="bg-gradient-to-b from-white to-gray-50 text-black py-24 px-6 md:px-16">
            <div className="text-center mb-20 max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-[#FFF8E1] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                    <CreditCard className="w-4 h-4" />
                    SECURE YOUR SPOT
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 leading-tight">
                    Tickets
                </h1>
                <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto">
                    Secure your spot at <span className="text-[#FFA500] font-semibold">Perfect Pretend</span>!
                    Choose your ticket, make your payment, and get ready for an unforgettable night.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
                <div>
                    <h2 className="text-3xl font-bold mb-8 text-gray-800 relative inline-block">
                        Ticket Options
                        <div className="absolute -bottom-2 left-0 w-16 h-1 bg-[#FFA500] rounded-full"></div>
                    </h2>

                    <div className="space-y-6">
                        {ticketOptions.map((ticket, index) => (
                            <div
                                key={index}
                                className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-6 border border-gray-100"
                                onMouseEnter={() => setHoveredTicket(index)}
                                onMouseLeave={() => setHoveredTicket(null)}
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                                            {ticket.name}
                                        </h3>
                                        <p className="text-gray-600 text-sm leading-relaxed">
                                            {ticket.description}
                                        </p>
                                    </div>
                                    <div className="text-right ml-4">
                                        <p className="text-[#FFA500] font-bold text-2xl mb-1">{ticket.price}</p>
                                        <div className="flex gap-1">
                                            {ticket.features.slice(0, 3).map((_, i) => (
                                                <div key={i} className="w-1 h-1 bg-[#FFA500] rounded-full"></div>
                                            ))}
                                        </div>
                                    </div>
                                </div>


                                <div className={`overflow-hidden transition-all duration-700 ease-out ${hoveredTicket === index
                                        ? 'max-h-96 opacity-100 translate-y-0'
                                        : 'max-h-0 opacity-0 -translate-y-4'
                                    }`}>
                                    <div className="pt-4 border-t border-gray-100">
                                        <p className="text-sm font-semibold text-gray-700 mb-3">What's Included:</p>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {ticket.features.map((feature, i) => (
                                                <div
                                                    key={i}
                                                    className="flex items-center gap-3 p-3 bg-gradient-to-r from-[#FFF8E1] to-[#FFECB3] rounded-xl hover:from-[#FFA500] hover:to-[#FF8C00] hover:text-white transition-all duration-500 group/feature hover:scale-105 hover:shadow-lg"
                                                    style={{
                                                        transitionDelay: hoveredTicket === index ? `${i * 100}ms` : '0ms'
                                                    }}
                                                >
                                                    <CheckCircle2 className="w-4 h-4 text-[#FFA500] group-hover/feature:text-white flex-shrink-0 transition-colors duration-500" />
                                                    <span className="text-sm font-medium transition-colors duration-500">{feature}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>


                                {hoveredTicket !== index && (
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {ticket.features.slice(0, 3).map((feature, i) => (
                                            <span
                                                key={i}
                                                className="bg-[#FFF8E1] text-gray-700 px-2 py-1 rounded-full text-xs font-medium"
                                            >
                                                {feature}
                                            </span>
                                        ))}
                                        {ticket.features.length > 3 && (
                                            <span className="bg-[#FFA500] text-white px-2 py-1 rounded-full text-xs font-medium">
                                                +{ticket.features.length - 3} more
                                            </span>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group w-full mt-8 bg-[#FFA500] hover:bg-[#FF8C00] text-white font-bold py-4 px-6 rounded-2xl text-lg transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-105 flex items-center justify-center gap-3"
                    >
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        Confirm Payment on WhatsApp
                    </a>
                </div>

                <div>
                    <h2 className="text-3xl font-bold mb-8 text-gray-800 relative inline-block">
                        Payment Details
                        <div className="absolute -bottom-2 left-0 w-16 h-1 bg-[#FFA500] rounded-full"></div>
                    </h2>

                    <div className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden">
                        <div className="bg-gradient-to-r from-[#FFA500] to-[#FFD700] p-6">
                            <div className="flex items-center gap-3 text-white">
                                <Shield className="w-6 h-6" />
                                <div>
                                    <h3 className="font-bold text-lg">Secure Bank Transfer</h3>
                                    <p className="text-white/90 text-sm">100% Secure Payment Processing</p>
                                </div>
                            </div>
                        </div>

                        <div className="p-6 space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl group hover:bg-[#FFF8E1] transition-colors">
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Bank Name</p>
                                        <p className="text-gray-800 font-semibold">First Bank</p>
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard("First Bank", "bank")}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white rounded-lg"
                                    >
                                        {copiedField === "bank" ? (
                                            <Check className="w-4 h-4 text-green-500" />
                                        ) : (
                                            <Copy className="w-4 h-4 text-gray-400 hover:text-[#FFA500]" />
                                        )}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl group hover:bg-[#FFF8E1] transition-colors">
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Account Name</p>
                                        <p className="text-gray-800 font-semibold">Perfect Pretend</p>
                                    </div>
                                    <button
                                        onClick={() => copyToClipboard("Perfect Pretend", "accountName")}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white rounded-lg"
                                    >
                                        {copiedField === "accountName" ? (
                                            <Check className="w-4 h-4 text-green-500" />
                                        ) : (
                                            <Copy className="w-4 h-4 text-gray-400 hover:text-[#FFA500]" />
                                        )}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl group hover:bg-[#FFF8E1] transition-colors">
                                    <div>
                                        <p className="text-sm text-gray-500 font-medium">Account Number</p>
                                        <p className="text-gray-800 font-semibold font-mono">1234567890</p>
                                    </div>
                                    <button
                                        onClick={copyAccountNumber}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-white rounded-lg"
                                    >
                                        {copiedAccount === "account" ? (
                                            <Check className="w-4 h-4 text-green-500" />
                                        ) : (
                                            <Copy className="w-4 h-4 text-gray-400 hover:text-[#FFA500]" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <div className="bg-[#FFF8E1] rounded-xl p-4 border-l-4 border-[#FFA500]">
                                <div className="flex items-start gap-3">
                                    <Banknote className="w-5 h-5 text-[#FFA500] mt-0.5 flex-shrink-0" />
                                    <div>
                                        <p className="font-semibold text-gray-800 text-sm mb-1">Important Notes:</p>
                                        <ul className="text-gray-600 text-sm space-y-1">
                                            <li>• Use your full name as payment reference</li>
                                            <li>• Keep your payment receipt safe</li>
                                            <li>• Confirmation takes 1-2 business hours</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-gray-200 pt-4">
                                <div className="flex items-center gap-3 mb-3">
                                    <CheckCircle2 className="w-5 h-5 text-[#FFA500]" />
                                    <h4 className="font-semibold text-gray-800">Payment Confirmation</h4>
                                </div>
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    After payment, click <span className="font-semibold text-[#FFA500]">Confirm Payment</span> to send your details via WhatsApp. Include your full name and payment receipt for verification.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Tickets;