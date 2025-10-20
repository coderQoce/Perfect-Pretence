import React, { useState } from "react";
import { Handshake, Gift, Camera, CheckCircle2, Mail, Megaphone, Eye, Users, Image, ArrowRight, Phone } from "lucide-react";

const Collaborators: React.FC = () => {
    const [hoveredCard, setHoveredCard] = useState<number | null>(null);

    return (
        <section id="partnership" className="bg-gradient-to-b from-gray-50 to-white text-black pt-28 pb-24 px-6 md:px-16 overflow-hidden">

            <div className="text-center mb-20 max-w-4xl mx-auto">
                <div className="inline-block mb-4">
                    <span className="bg-[#FFF3E0] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold tracking-wide">
                        PARTNERSHIP OPPORTUNITIES
                    </span>
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-black leading-tight">
                    Collaborate <span className="text-[#FFA500]">With Us</span>
                </h1>
                <p className="text-gray-700 text-xl leading-relaxed max-w-3xl mx-auto">
                    <span className="text-[#FFA500] font-semibold">Perfect Pretend</span> isn't just another event  it's a cultural movement shaping Lagos' most vibrant stories through creativity and connection.
                </p>
            </div>


            <div className="text-center mb-24">
                <h2 className="text-3xl md:text-4xl font-bold mb-16 text-black relative inline-block">
                    Partnership Opportunities
                    <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-[#FFA500] rounded-full"></div>
                </h2>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                    {[
                        {
                            icon: Handshake,
                            title: "Event Sponsors",
                            description: "Partner with us as a sponsor to gain top-tier visibility and brand association throughout the event.",
                            features: [
                                { icon: Eye, text: "Visibility across media walls, banners, and influencer content" },
                                { icon: Megaphone, text: "Mentions during highlights and live sessions" },
                                { icon: Users, text: "Direct engagement with 1000+ creators and professionals" }
                            ]
                        },
                        {
                            icon: Gift,
                            title: "Product & Brand Exhibitors",
                            description: "Exhibit your brand or product directly to a fashion-forward and experience-driven audience.",
                            features: [
                                { icon: Image, text: "Lifestyle placements in branded photo & video content" },
                                { icon: CheckCircle2, text: "Real-time feedback and engagement from attendees" },
                                { icon: Users, text: "Networking opportunities with other top brands" }
                            ]
                        },
                        {
                            icon: Camera,
                            title: "Media & Lifestyle Collaborators",
                            description: "Join as a media partner or lifestyle collaborator to co-create engaging, trend-worthy content.",
                            features: [
                                { icon: Megaphone, text: "Collaborative content creation & live coverage" },
                                { icon: Eye, text: "Shared visibility across event and partner platforms" },
                                { icon: Users, text: "Access to the Perfect Pretend creator community" }
                            ]
                        }
                    ].map((card, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                            onMouseEnter={() => setHoveredCard(index)}
                            onMouseLeave={() => setHoveredCard(null)}
                        >

                            <div className={`absolute inset-0 bg-gradient-to-br from-[#FFF3E0] to-[#FFE4B2] opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${hoveredCard === index ? 'opacity-100' : ''}`}></div>


                            <div className="relative z-10 p-8 h-full flex flex-col">

                                <div className={`bg-white group-hover:bg-[#FFA500] transition-all duration-300 w-16 h-16 rounded-2xl flex justify-center items-center mx-auto mb-6 shadow-md group-hover:shadow-lg group-hover:scale-110`}>
                                    <card.icon
                                        className={`text-[#FFA500] group-hover:text-white transition-colors duration-300`}
                                        size={28}
                                    />
                                </div>

                                <h3 className="text-2xl font-bold mb-4 text-gray-800 group-hover:text-gray-900 transition-colors">
                                    {card.title}
                                </h3>


                                <p className="text-gray-600 mb-6 leading-relaxed flex-grow">
                                    {card.description}
                                </p>


                                <ul className="space-y-4 mb-6 text-left">
                                    {card.features.map((feature, featureIndex) => (
                                        <li key={featureIndex} className="flex items-start space-x-3 group/item">
                                            <feature.icon
                                                className="text-[#FFA500] mt-1 flex-shrink-0 group-hover:scale-110 transition-transform duration-300"
                                                size={18}
                                            />
                                            <span className="text-gray-700 text-sm leading-relaxed group-hover/item:text-gray-900 transition-colors">
                                                {feature.text}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>


                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </div>
                    ))}
                </div>
            </div>


            <div className="max-w-6xl mx-auto mb-24">
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-800">
                        Why Collaborate with <span className="text-[#FFA500]">Perfect Pretend</span>
                    </h2>
                    <p className="text-gray-600 text-xl max-w-2xl mx-auto">
                        Join forces with Lagos' most innovative event experience
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {[
                        {
                            icon: "👁️",
                            text: "Unmatched visibility across media, influencers, and live activations"
                        },
                        {
                            icon: "🤝",
                            text: "Connect with 1000+ creators, entrepreneurs, and lifestyle enthusiasts"
                        },
                        {
                            icon: "⭐",
                            text: "Be part of Lagos' most talked-about event experience"
                        },
                        {
                            icon: "🎯",
                            text: "Enjoy premium placements in digital and on-site storytelling"
                        },
                        {
                            icon: "💫",
                            text: "Create lasting brand impressions through authentic engagement"
                        },
                        {
                            icon: "🔑",
                            text: "Exclusive access to trend-setting audiences and communities"
                        }
                    ].map((benefit, index) => (
                        <div
                            key={index}
                            className="group text-center p-8 hover:bg-gradient-to-br from-[#FFF3E0] to-[#FFE4B2] rounded-3xl transition-all duration-500 hover:scale-105"
                        >
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-500">
                                {benefit.icon}
                            </div>
                            <p className="text-gray-700 text-lg leading-relaxed group-hover:text-gray-900">
                                {benefit.text}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFF3E0] to-[#FFE4B2] py-20 text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                        Ready to Create <span className="text-[#FFA500]">Something Amazing?</span>
                    </h2>
                    <p className="text-gray-600 text-xl mb-8 max-w-2xl mx-auto leading-relaxed">
                        Let's discuss how we can build an unforgettable partnership that resonates with Lagos' most vibrant audience.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-10">

                        <div className="flex items-center gap-3">
                            <Mail className="text-[#FFA500]" size={24} />
                            <a
                                href="mailto:partner@sheedaevents.com"
                                className="text-gray-800 font-semibold hover:text-[#FFA500] transition-colors text-lg"
                            >
                                partner@sheedaevents.com
                            </a>
                        </div>

                        <div className="hidden sm:block text-gray-400">•</div>


                        <div className="flex items-center gap-3">
                            <Phone className="text-[#FFA500]" size={24} />
                            <span className="text-gray-800 font-semibold text-lg">
                                +234 803 239 2643
                            </span>
                        </div>
                    </div>

                    <a
                        href="https://wa.me/2348032392643?text=Hi%20Sheeda%20Events!%20I'm%20interested%20in%20starting%20a%20partnership%20conversation%20for%20Perfect%20Pretend."
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <button className="bg-[#FFA500] hover:bg-[#FF8C00] text-white px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg flex items-center gap-3 mx-auto group">
                            Start Partnership Conversation
                            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
                        </button>
                    </a>

                </div>
            </div>
        </section>
    );
};

export default Collaborators;