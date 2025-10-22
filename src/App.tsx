import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EventDetails from "./components/EventDetails";
import Collaborators from "./components/Collaborators";
import Audition from "./components/Audition";
import Tickets from "./components/Tickets";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Crew from "./components/Crew";

const App: React.FC = () => {
  return (
    <div className="font-sans bg-white text-black min-h-screen">
      <Navbar />
      <Hero />
      <EventDetails />
      <Collaborators />
      <Audition />
      <Crew />
      <Tickets />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
