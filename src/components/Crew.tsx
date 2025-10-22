import React, { useState } from "react";
import { Play, Pause, Volume2, VolumeX, Users, Video, Star, Heart, } from "lucide-react";

const Crew: React.FC = () => {
    const [playingVideo, setPlayingVideo] = useState<number | null>(null);
    const [mutedVideos, setMutedVideos] = useState<{ [key: number]: boolean }>({});

    const toggleVideo = (index: number) => {
        if (playingVideo === index) {
            setPlayingVideo(null);
        } else {
            setPlayingVideo(index);
        }
    };

    const toggleMute = (index: number) => {
        setMutedVideos(prev => ({
            ...prev,
            [index]: !prev[index]
        }));
    };

    const weddingRoles = [
        {
            name: "The Bride",
            role: "Star of the Show",
            image: "/crew/bride.jpg",
            video: "/videos/bride-intro.mp4",
            description: "The beautiful centerpiece of our pretend wedding, bringing grace and elegance to the ceremony.",
            responsibilities: [
                "Walk down the aisle",
                "Exchange vows",
                "First dance",
                "Photo sessions",
                "Guest interactions"
            ]
        },
        {
            name: "The Groom",
            role: "Leading Man",
            image: "/crew/groom.jpg",
            video: "/videos/groom-intro.mp4",
            description: "The dashing partner who completes our perfect couple, adding charm and personality to the event.",
            responsibilities: [
                "Wait at the altar",
                "Exchange rings",
                "First dance",
                "Toasts and speeches",
                "Guest greetings"
            ]
        },
        {
            name: "Maid of Honor",
            role: "Bride's Right Hand",
            image: "/crew/maid-of-honor.jpg",
            video: "/videos/maid-honor-intro.mp4",
            description: "The bride's closest confidante, ensuring everything runs smoothly and supporting the bride throughout.",
            responsibilities: [
                "Bride's preparations",
                "Holding the bouquet",
                "Witnessing the ceremony",
                "Toast at reception",
                "Troubleshooting"
            ]
        },
        {
            name: "Best Man",
            role: "Groom's Wingman",
            image: "/crew/best-man.jpg",
            video: "/videos/best-man-intro.mp4",
            description: "The groom's trusted friend who keeps things light-hearted and ensures the groom is ready for the big moment.",
            responsibilities: [
                "Groom's preparations",
                "Holding the rings",
                "Best man speech",
                "Bachelor party planning",
                "Supporting the groom"
            ]
        },
        {
            name: "Bridesmaids",
            role: "Bride's Entourage",
            image: "/crew/bridesmaids.jpg",
            video: "/videos/bridesmaids-intro.mp4",
            description: "The bride's supportive circle who add beauty and joy to the wedding party.",
            responsibilities: [
                "Processional walk",
                "Bride support",
                "Guest assistance",
                "Photo sessions",
                "Reception activities"
            ]
        },
        {
            name: "Groomsmen",
            role: "Groom's Squad",
            image: "/crew/groomsmen.jpg",
            video: "/videos/groomsmen-intro.mp4",
            description: "The groom's reliable team who bring energy and camaraderie to the wedding celebration.",
            responsibilities: [
                "Processional walk",
                "Ushering guests",
                "Reception setup",
                "Photo sessions",
                "Party atmosphere"
            ]
        },
        {
            name: "Flower Girl",
            role: "Little Princess",
            image: "/crew/flower-girl.jpg",
            video: "/videos/flower-girl-intro.mp4",
            description: "The adorable young attendant who spreads petals and joy down the aisle.",
            responsibilities: [
                "Scatter flower petals",
                "Walk before bride",
                "Photo sessions",
                "Bring cuteness factor",
                "Special moments"
            ]
        },
        {
            name: "Ring Bearer",
            role: "Little Gentleman",
            image: "/crew/ring-bearer.jpg",
            video: "/videos/ring-bearer-intro.mp4",
            description: "The charming young attendant who carries the rings in a special procession.",
            responsibilities: [
                "Carry the rings",
                "Walk with flower girl",
                "Photo sessions",
                "Adorable moments",
                "Special procession"
            ]
        },
        {
            name: "Officiant",
            role: "Ceremony Leader",
            image: "/crew/officiant.jpg",
            video: "/videos/officiant-intro.mp4",
            description: "The person who guides our pretend couple through their ceremonial vows and declarations.",
            responsibilities: [
                "Lead the ceremony",
                "Guide the vows",
                "Pronounce the couple",
                "Ceremony flow",
                "Legal-style proceedings"
            ]
        }
    ];

    return (
        <section id="crew" className="bg-gradient-to-b from-white to-gray-50 text-black pt-28 pb-24 px-6 md:px-16">

            <div className="text-center mb-20 max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-[#FFF8E1] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                    <Heart className="w-4 h-4" />
                    WEDDING PARTY ROLES
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 leading-tight">
                    Meet the <span className="text-[#FFA500]">Wedding Party</span>
                </h1>
                <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto">
                    Discover the key roles that make our pretend wedding ceremony magical.
                    Each position brings unique charm and tradition to create the perfect wedding experience.
                </p>
            </div>


            <div className="max-w-7xl mx-auto mb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {weddingRoles.map((member, index) => (
                        <div
                            key={index}
                            className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
                        >

                            <div className="relative h-64 bg-gray-200 overflow-hidden">

                                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                                    <div className="text-center text-white">
                                        <Video className="w-12 h-12 mx-auto mb-2 opacity-70" />
                                        <p className="text-sm font-medium">Role Introduction</p>
                                    </div>
                                </div>

                                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                                    <button
                                        onClick={() => toggleVideo(index)}
                                        className="bg-[#FFA500] hover:bg-[#FF8C00] text-white rounded-full p-3 transition-all duration-300 hover:scale-110 shadow-lg"
                                    >
                                        {playingVideo === index ? (
                                            <Pause className="w-5 h-5" />
                                        ) : (
                                            <Play className="w-5 h-5" />
                                        )}
                                    </button>

                                    <button
                                        onClick={() => toggleMute(index)}
                                        className="bg-black/50 hover:bg-black/70 text-white rounded-full p-2 transition-all duration-300"
                                    >
                                        {mutedVideos[index] ? (
                                            <VolumeX className="w-4 h-4" />
                                        ) : (
                                            <Volume2 className="w-4 h-4" />
                                        )}
                                    </button>
                                </div>


                                <div className="absolute top-4 left-4 bg-[#FFA500] text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    {member.role}
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{member.name}</h3>
                                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{member.description}</p>


                                <div className="mb-4">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Heart className="w-4 h-4 text-[#FFA500]" />
                                        <span className="text-sm font-semibold text-gray-700">Key Responsibilities</span>
                                    </div>
                                    <div className="space-y-2">
                                        {member.responsibilities.map((responsibility, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-2 text-sm text-gray-600"
                                            >
                                                <div className="w-1.5 h-1.5 bg-[#FFA500] rounded-full"></div>
                                                <span>{responsibility}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    onClick={() => toggleVideo(index)}
                                    className="w-full bg-gray-100 hover:bg-[#FFA500] hover:text-white text-gray-700 py-2 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                                >
                                    {playingVideo === index ? (
                                        <>
                                            <Pause className="w-4 h-4" />
                                            Pause Introduction
                                        </>
                                    ) : (
                                        <>
                                            <Play className="w-4 h-4" />
                                            Watch Role Intro
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="max-w-4xl mx-auto">
                <div className="bg-gradient-to-r from-[#FFF8E1] to-[#FFE4B2] rounded-3xl p-12 text-center">
                    <div className="flex justify-center mb-6">
                        <Star className="text-[#FFA500]" size={40} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-4 text-gray-800">
                        Want to Be Part of Our Wedding Party?
                    </h3>
                    <p className="text-gray-700 text-lg mb-8 max-w-2xl mx-auto">
                        We're looking for charismatic individuals to fill these traditional wedding roles.
                        Bring your personality and energy to create an unforgettable pretend wedding experience!
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="#auditions"
                            className="bg-[#FFA500] hover:bg-[#FF8C00] text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg"
                        >
                            Apply for a Role
                        </a>
                        <a
                            href="#tickets"
                            className="border-2 border-[#FFA500] text-[#FFA500] hover:bg-[#FFA500] hover:text-white font-bold py-4 px-8 rounded-2xl transition-all duration-300 hover:scale-105"
                        >
                            Get Tickets
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Crew;