import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, User } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const faculties = {
  'Department of Computer Science': [
    { name: 'Athira R S', role: 'Head of the Department', photo: '/images/athira.jfif' },
    { name: 'Muhammed Roshan A', role: 'Assistant Professor', photo: '/images/roshan.png' },
    { name: 'Remya S Das', role: 'Assistant Professor', photo: '/images/remya.jfif' },
    { name: 'Rakhi Gopan R', role: 'Assistant Professor', photo: '/images/rakhi.jfif' },
    { name: 'Lekshmi P', role: 'Lab Instructor', photo: '/images/lekshmi.jfif' },
  ],
  'Department of Commerce': [
    { name: 'Chandralekha K S', role: 'Head of the Department', photo: '/images/principal.png' },
    { name: 'Reeja Vijayan', role: 'Assistant Professor', photo: '/images/reeja.jfif' },
    { name: 'Shani Raj D', role: 'Assistant Professor', photo: '/images/shani.png' },
    { name: 'Sujitha I S', role: 'Assistant Professor', photo: '/images/sujitha.png' },
  ],
};

const FacultyCard = ({ name, role, photo }) => {
  const isHOD = role.includes('Head');
  
  return (
    <div className="faculty-card group relative bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 flex flex-col h-full border border-slate-100/80">
      {/* Photo header with scale-up hover zoom */}
      <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-50">
        <img
          src={photo}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      </div>

      {/* Profile Details */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 relative z-10 bg-white">
        <div className="space-y-3">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border ${
            isHOD 
              ? 'bg-blue-50 text-blue-700 border-blue-100' 
              : 'bg-slate-50 text-slate-600 border-slate-100'
          }`}>
            {role}
          </span>
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight transition duration-300 group-hover:text-blue-600">
            {name}
          </h3>
        </div>

        {/* Directory Card Footer */}
        <div className="pt-4 border-t border-slate-50 flex items-center justify-between text-slate-400">
          <span className="text-xs font-semibold text-slate-500">UIT Tholicode</span>
          <div className="flex gap-2">
            <a 
              href="mailto:uittholicode@gmail.com" 
              className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
              title="Send Mail"
            >
              <Mail size={16} />
            </a>
            <button 
              className="p-2 rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all duration-300"
              title="View Profile"
            >
              <User size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FacultySection = () => {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const paraRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        y: -40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headingRef.current,
          start: 'top 85%',
        },
      });

      gsap.from(paraRef.current, {
        y: 30,
        opacity: 0,
        duration: 1,
        delay: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: paraRef.current,
          start: 'top 85%',
        },
      });

      gsap.utils.toArray('.faculty-title').forEach((title) => {
        gsap.from(title, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 90%',
          },
        });
      });

      gsap.utils.toArray('.faculty-card').forEach((card) => {
        gsap.from(card, {
          y: 50,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="relative bg-gradient-to-r from-blue-950 to-indigo-950 text-white">
        <div className="relative z-10 px-6 py-28 text-center">
          <h1 ref={headingRef} className="text-4xl sm:text-5xl font-extrabold mb-4 font-serif">
            Meet Our Faculty
          </h1>
          <p ref={paraRef} className="text-slate-300 text-lg max-w-3xl mx-auto leading-relaxed">
            Our faculty members are highly qualified and dedicated to providing high-quality
            education, mentorship, and research guidance.
          </p>
        </div>
      </section>

      <section ref={sectionRef} className="px-6 md:px-20 py-16 bg-slate-50">
        <div className="max-w-screen-xl mx-auto">
          {Object.entries(faculties).map(([department, members]) => (
            <div key={department} className="mb-20">
              <div className="flex justify-center sm:justify-start">
                <h3 className="faculty-title sm:text-3xl text-2xl font-bold text-slate-800 mb-8 border-b-4 border-blue-600 pb-2 inline-block">
                  {department}
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {members.map((faculty, idx) => (
                  <FacultyCard key={idx} {...faculty} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default FacultySection;
