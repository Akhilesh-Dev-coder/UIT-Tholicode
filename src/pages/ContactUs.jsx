import React, { useState } from 'react'
import Header from '../components/Header'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ContactSection from '../components/ContactSection'
import SEO from '../components/SEO'

const ContactUs = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  }

  return (
    <div className="relative">
      <SEO 
        title="Contact Us"
        description="Get in touch with UIT Tholicode, Nedumangad Regional Centre. Find our phone number, email address, maps location, and contact form details." 
        keywords="Contact UIT Tholicode, UIT Tholicode Phone Number, UIT Tholicode Email, College Address Nedumangad" 
      />
      <div className="overflow-x-hidden">
        <Header isMenuOpen={isMenuOpen} toggleMenu={() => setMenuOpen((prev) => !prev)} />
        <Navbar isMenuOpen={isMenuOpen} toggleMenu={() => setMenuOpen((prev) => !prev)} setMenuOpen={setMenuOpen} />
        <ContactSection/>
        <Footer/>
      </div>
    </div>
  )
}

export default ContactUs
