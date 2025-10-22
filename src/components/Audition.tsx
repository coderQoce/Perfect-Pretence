import React, { useState } from "react";
import { CheckCircle, Camera, Video, Instagram, Calendar, Star, Award, Users, Copy, Check, Heart, UserCheck } from "lucide-react";

const Audition: React.FC = () => {
    const [copiedHashtag, setCopiedHashtag] = useState<string | null>(null);

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopiedHashtag(text);
        setTimeout(() => setCopiedHashtag(null), 2000);
    };

    const hashtags = [
        "#PerfectPretendAudition",
        "#PerfectPretend"
    ];

    return (
        <section id="auditions" className="bg-gradient-to-b from-white to-gray-50 text-black pt-28 pb-24 px-6 md:px-16">

            <div className="text-center mb-20 max-w-4xl mx-auto">
                <div className="inline-flex items-center gap-2 bg-[#FFF8E1] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold mb-6">
                    <Heart className="w-4 h-4" />
                    PERFECT PRETEND AUDITION
                </div>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 leading-tight">
                    Become Our <span className="text-[#FFA500]">Perfect Bride</span> or <span className="text-[#FFA500]">Groom</span>
                </h1>
                <p className="text-gray-600 text-xl leading-relaxed max-w-3xl mx-auto">
                    Think you've got the vibe to be our <span className="font-bold text-gray-800">Perfect Bride or Groom?</span>
                    This is your moment! Become the Face of <span className="text-[#FFA500] font-semibold">The Perfect Pretend 2025!</span>
                </p>
            </div>


            <div className="max-w-6xl mx-auto mb-24">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 relative inline-block">
                        How to Enter
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-20 h-1 bg-[#FFA500] rounded-full"></div>
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100">
                        <div className="flex flex-col items-center text-center">
                            <div className="bg-[#FFF8E1] rounded-2xl p-4 mb-6 group-hover:bg-[#FFA500] group-hover:scale-110 transition-all duration-300">
                                <Video className="text-[#FFA500] group-hover:text-white" size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">🎥 Video Submission</h3>
                            <p className="text-gray-600 mb-6 text-lg">
                                Record a <span className="font-bold text-[#FFA500]">full-view 60-second video</span> introducing yourself:
                            </p>
                            <ul className="space-y-4 text-left w-full max-w-sm">
                                {[
                                    "• Name",
                                    "• Height",
                                    "• City",
                                    "• Why you're the Perfect Fit",
                                ].map((item, i) => (
                                    <li key={i} className="flex items-center space-x-4 group/item hover:translate-x-2 transition-transform duration-300">
                                        <div className="bg-[#FFF8E1] rounded-full p-1 group-hover/item:bg-[#FFA500] transition-colors">
                                            <CheckCircle className="text-[#FFA500] group-hover/item:text-white" size={20} />
                                        </div>
                                        <span className="text-gray-700 font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>


                    <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100">
                        <div className="flex flex-col items-center text-center">
                            <div className="bg-[#FFF8E1] rounded-2xl p-4 mb-6 group-hover:bg-[#FFA500] group-hover:scale-110 transition-all duration-300">
                                <Camera className="text-[#FFA500] group-hover:text-white" size={32} />
                            </div>
                            <h3 className="text-2xl font-bold mb-4 text-gray-800">📲 Post on Instagram or TikTok</h3>

                            <div className="space-y-4 w-full max-w-sm mb-6">
                                <div className="flex items-center gap-3 p-3 bg-[#FFF8E1] rounded-xl hover:bg-[#FFA500] hover:text-white transition-all duration-300 group/step">
                                    <div className="bg-white text-[#FFA500] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold group-hover/step:bg-[#FF8C00] group-hover/step:text-white">1</div>
                                    <span className="font-medium">Follow @sheedaevents</span>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-[#FFF8E1] rounded-xl hover:bg-[#FFA500] hover:text-white transition-all duration-300 group/step">
                                    <div className="bg-white text-[#FFA500] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold group-hover/step:bg-[#FF8C00] group-hover/step:text-white">2</div>
                                    <span className="font-medium">Tag @sheedaevents in your post</span>
                                </div>

                                <div className="flex items-center gap-3 p-3 bg-[#FFF8E1] rounded-xl hover:bg-[#FFA500] hover:text-white transition-all duration-300 group/step">
                                    <div className="bg-white text-[#FFA500] rounded-full w-6 h-6 flex items-center justify-center text-sm font-bold group-hover/step:bg-[#FF8C00] group-hover/step:text-white">3</div>
                                    <span className="font-medium">Use the official hashtags:</span>
                                </div>
                            </div>

                            <div className="space-y-3 w-full max-w-xs">
                                {hashtags.map((hashtag, index) => (
                                    <div
                                        key={index}
                                        className="bg-[#FFF8E1] rounded-xl py-3 px-4 font-semibold text-gray-800 hover:bg-[#FFA500] hover:text-white transition-all duration-300 cursor-pointer flex items-center justify-between group/hashtag"
                                        onClick={() => copyToClipboard(hashtag)}
                                    >
                                        <span>{hashtag}</span>
                                        <div className="opacity-0 group-hover/hashtag:opacity-100 transition-opacity duration-300">
                                            {copiedHashtag === hashtag ? (
                                                <Check className="w-4 h-4 text-white" />
                                            ) : (
                                                <Copy className="w-4 h-4 text-gray-600 group-hover/hashtag:text-white" />
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>


                <div className="mt-12 bg-gradient-to-r from-[#FFF8E1] to-[#FFE4B2] rounded-3xl p-8 text-center">
                    <div className="flex items-center justify-center gap-3 mb-4">
                        <UserCheck className="text-[#FFA500]" size={28} />
                        <h3 className="text-2xl font-bold text-gray-800">Selection Criteria</h3>
                    </div>
                    <p className="text-gray-700 text-lg mb-4">
                        Selection will be based on <span className="font-semibold text-[#FFA500]">creativity, engagement, and overall fit</span> with The Perfect Pretend theme.
                    </p>
                    <p className="text-gray-600 text-sm italic">
                        Terms and conditions apply.
                    </p>
                </div>
            </div>

            <div className="bg-gradient-to-br from-[#FFF8E1] to-[#FFE4B2] py-20 text-center">
                <div className="max-w-4xl mx-auto px-6">
                    <div className="flex justify-center mb-6">
                        <Calendar className="text-[#FFA500]" size={36} />
                    </div>

                    <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
                        Become the Face of The Perfect Pretend 2025!
                    </h3>

                    <p className="text-gray-700 text-lg mb-8 leading-relaxed max-w-2xl mx-auto">
                        The selected couple will be featured in <span className="text-[#FFA500] font-semibold">The Perfect Pretend</span> happening
                        <span className="font-bold text-gray-800"> Dec 26th</span> at
                        <span className="font-bold text-gray-800"> Highpoint Event Centre, Ikeja</span>.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <div className="flex items-center gap-3 text-gray-700">
                            <Users className="text-[#FFA500]" size={20} />
                            <span>Have questions? Contact us:</span>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a
                                href="mailto:partner@sheedaevents.com"
                                className="text-[#FFA500] font-semibold hover:underline hover:text-[#FF8C00] transition-colors"
                            >
                                partner@sheedaevents.com
                            </a>
                            <span className="hidden sm:block text-gray-400">•</span>
                            <span className="font-semibold text-gray-800">
                                +234 803 239 2643
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Audition;