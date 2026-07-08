import { MoveRight } from 'lucide-react'
import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger);

const Section = () => {
  const navigateTo = useNavigate();
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const paragraphRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(titleRef.current, 
        { opacity: 0, y: 50, rotationX: 45 },
        { 
          opacity: 1, 
          y: 0, 
          rotationX: 0,
          duration: 1,
          ease: "power3.out"
        }
      )
      .fromTo(paragraphRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.5"
      )
      .fromTo(".image-column",
        { opacity: 0, scale: 0.95, x: 40 },
        {
          opacity: 1,
          scale: 1,
          x: 0,
          duration: 1,
          ease: "power2.out"
        }, "-=0.8"
      )
      .fromTo(buttonRef.current,
        { opacity: 0, scale: 0.5, rotation: -10 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 0.8,
          ease: "back.out(1.7)"
        }, "-=0.4");

      const highlights = paragraphRef.current?.querySelectorAll('.highlight') || [];
      if (highlights.length > 0) {
        gsap.fromTo(highlights,
          { backgroundColor: "transparent", scale: 1 },
          {
            backgroundColor: "#dbeafe",
            scale: 1.02,
            duration: 0.4,
            stagger: 0.15,
            delay: 1.5,
            yoyo: true,
            repeat: 1,
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 50%",
            }
          }
        );
      }

    }, containerRef);

    const button = buttonRef.current;
    if (button) {
      const handleMouseEnter = () => {
        gsap.to(button, {
          scale: 1.05,
          backgroundColor: "#1e3a8a",
          duration: 0.3,
          ease: "power2.out"
        });
        
        gsap.to(button.querySelector('svg'), {
          x: 8,
          rotate: 10,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      const handleMouseLeave = () => {
        gsap.to(button, {
          scale: 1,
          backgroundColor: "#1e40af",
          duration: 0.3,
          ease: "power2.out"
        });
        
        gsap.to(button.querySelector('svg'), {
          x: 0,
          rotate: 0,
          duration: 0.3,
          ease: "power2.out"
        });
      };

      button.addEventListener('mouseenter', handleMouseEnter);
      button.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        ctx.revert();
        button.removeEventListener('mouseenter', handleMouseEnter);
        button.removeEventListener('mouseleave', handleMouseLeave);
      };
    }

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="py-20 px-6 sm:px-12 lg:px-24 bg-gradient-to-b from-white to-slate-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Column - Content */}
        <div className="space-y-6">
          <div ref={titleRef} className="space-y-2">
            <h3 className="text-sm font-bold text-blue-600 uppercase tracking-widest">
              Who We Are
            </h3>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-serif leading-tight">
              A Few Words About Us
            </h2>
            <div className="w-16 h-1 bg-blue-600 rounded-full"></div>
          </div>
          
          <p ref={paragraphRef} className="text-slate-600 sm:text-lg text-sm leading-relaxed text-justify">
            Nestled in the serene village of Tholicode (Pulimoodu) in Tholicode Panchayath, our college
            offers a peaceful learning environment away from the hustle and bustle of the city. Located
            just 13 kilometers from Nedumangad town, the college is surrounded by lush greenery,
            rolling hills, and the refreshing charm of nature.
            <br /><br />
            Established in 2017, the college started with two undergraduate programs, B.Sc. Computer
            Science and B.Com. Commerce with Computer Applications. Committed to academic
            excellence, we provide quality education with modern facilities while preserving the beauty
            of our rural surroundings. The calm and pollution-free environment enhances the learning
            experience, making it an ideal place for students to grow academically and personally.
            <br /><br />
            <span className="font-semibold text-blue-900 highlight">
              Join us and be a part of a journey that blends knowledge with nature!
            </span>
          </p>
          
          <div className="pt-2">
            <button 
              ref={buttonRef}
              onClick={() => navigateTo('/about-us')} 
              className="hover:bg-blue-900 cursor-pointer text-sm font-semibold flex gap-3 px-8 py-3.5 rounded-full bg-blue-950 text-white items-center shadow-lg shadow-blue-950/20 transition-all duration-300"
            >
              LEARN MORE <MoveRight size={16} />
            </button>
          </div>
        </div>

        {/* Right Column - Image Card */}
        <div className="image-column relative group w-full max-w-lg mx-auto lg:max-w-none">
          {/* Decorative Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-3xl opacity-10 blur-2xl group-hover:opacity-20 transition duration-500"></div>
          
          <div className="relative overflow-hidden rounded-3xl border-4 border-white shadow-2xl transition duration-500 group-hover:scale-[1.01]">
            <img 
              src="/images/campusPic.avif" 
              alt="UIT Tholicode Campus" 
              className="w-full h-[250px] sm:h-[350px] lg:h-[400px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 to-transparent"></div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Section;
