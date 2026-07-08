import { useState } from "react";
import Header from "../components/Header";
import Navbar from "../components/Navbar";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaWhatsapp } from "react-icons/fa";
import ChatBot from "../components/ChatBot";
import Footer from "../components/Footer";
import Infrasection from "../components/Infrasection";
import SEO from "../components/SEO";
gsap.registerPlugin(ScrollTrigger);

export default function Infrastructure() {
  const [isMenuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative">
      <SEO 
        title="Campus Facilities"
        description="Discover the infrastructure and facilities at UIT Tholicode. Our campus features fully-equipped computer laboratories, academic reference libraries, and comfortable study halls." 
        keywords="UIT Tholicode Lab, UIT Tholicode Library, College Facilities Nedumangad, Computer Science Labs" 
      />
      <div className="overflow-x-hidden">
        <Header isMenuOpen={isMenuOpen} toggleMenu={() => setMenuOpen((prev) => !prev)} />
        <Navbar isMenuOpen={isMenuOpen} toggleMenu={() => setMenuOpen((prev) => !prev)} setMenuOpen={setMenuOpen} />
        <Infrasection/>
        <ChatBot/>
        <Footer/>
      </div>
      <a
            href="https://wa.me/919074311597"
            target="_blank"
            className="fixed bottom-5 left-5 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg"
          >
            <FaWhatsapp size={30} />
          </a>
    </div>
  );
}
