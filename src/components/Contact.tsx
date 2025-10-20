import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, MessageCircle, User, MessageSquare } from "lucide-react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const { name, email, message } = formData;
    
    // Create mailto link with pre-filled content
    const subject = `Contact Form Submission from ${name}`;
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0AMessage:%0D%0A${message}`;
    
    window.location.href = `mailto:partner@sheedaevents.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="bg-gradient-to-br from-white to-[#FFF8E1] py-24 px-6 md:px-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-[#FFF8E1] text-[#FFA500] px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <MessageSquare className="w-4 h-4" />
            GET IN TOUCH
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 leading-tight">
            Let's Start a <span className="text-[#FFA500]">Conversation</span>
          </h1>
          <p className="text-gray-600 text-xl leading-relaxed">
            Have questions about <span className="text-[#FFA500] font-semibold">The Perfect Pretend</span>? 
            We'd love to hear from you! Reach out via the form below or contact us directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Contact Form */}
          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10">
            <h2 className="text-2xl md:text-3xl font-bold mb-8 text-gray-800">
              Send us a Message
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FFA500] focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="Enter your full name"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FFA500] focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Message *
                </label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full p-4 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-[#FFA500] focus:border-transparent outline-none transition-all duration-300 bg-gray-50 hover:bg-white resize-none"
                  placeholder="Tell us about your inquiry..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-[#FFA500] hover:bg-[#FF8C00] text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg flex items-center justify-center gap-3 group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                Send Message via Email
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col justify-center space-y-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
                Contact Information
              </h2>
              <p className="text-gray-600 mb-8 text-lg">
                Reach out to us through any of these channels. We're always happy to help!
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <div className="bg-[#FFF8E1] rounded-xl p-3 group-hover:bg-[#FFA500] group-hover:scale-110 transition-all duration-300">
                  <Phone className="text-[#FFA500] group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Phone Number</p>
                  <p className="text-gray-800 font-semibold text-lg">+234 803 239 2643</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <div className="bg-[#FFF8E1] rounded-xl p-3 group-hover:bg-[#FFA500] group-hover:scale-110 transition-all duration-300">
                  <Mail className="text-[#FFA500] group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email Address</p>
                  <p className="text-gray-800 font-semibold text-lg">partner@sheedaevents.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white hover:shadow-lg transition-all duration-300 group">
                <div className="bg-[#FFF8E1] rounded-xl p-3 group-hover:bg-[#FFA500] group-hover:scale-110 transition-all duration-300">
                  <MapPin className="text-[#FFA500] group-hover:text-white w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-gray-800 font-semibold text-lg">Lagos, Nigeria</p>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/2348032392643?text=Hello!%20I'd%20like%20to%20make%20an%20enquiry%20about%20Perfect%20Pretend."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#FFA500] hover:bg-[#FF8C00] text-white font-bold py-4 px-6 rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-2xl shadow-lg flex items-center justify-center gap-3 group"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;