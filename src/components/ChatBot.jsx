import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, User } from 'lucide-react';

const FAQ_DATA = [
  {
    keywords: ['about', 'uit', 'tholicode', 'college', 'history', 'established', 'establish', 'start', 'when', 'regional', 'nedumangad'],
    answer: "About UIT Tholicode:\nEstablished in 2017 by the University of Kerala, UIT Tholicode is a center of academic excellence located in the serene, nature-rich village of Tholicode (Pulimoodu), Nedumangad. The institution aims to train students for professional careers in information technology, computer science, finance, and business management."
  },
  {
    keywords: ['admission', 'apply', 'registration', 'admissions', 'how to apply', 'join', 'process', 'portal'],
    answer: "Admission Procedure:\nAdmissions for the academic year 2025-2026 are conducted online through the Kerala University Single Window Admission Portal. You can register online at https://admissions.keralauniversity.ac.in/. Seats are allotted based on academic merit and university reservation guidelines."
  },
  {
    keywords: ['fee', 'fees', 'cost', 'charge', 'registration fee', 'application fee'],
    answer: "Admission Registration Fee:\nThe online registration fee for Kerala University admission is 900 rupees for General/OBC candidates and 500 rupees for SC/ST candidates."
  },
  {
    keywords: ['quota', 'management', 'direct', 'community', 'seat', 'seats'],
    answer: "Management and Community Quota:\nSeats are available under both general merit allotments and community/management quotas. For direct management or community quota admissions, please contact the college administration office at 0472 2878944 or visit the campus directly."
  },
  {
    keywords: ['course', 'courses', 'program', 'programs', 'study', 'offer', 'ug', 'degree', 'degrees', 'syllabus'],
    answer: "Programmes Offered:\nUIT Tholicode offers two major four-year undergraduate programmes (FYUGP) aligned with the National Education Policy:\n1. B.Sc. Computer Science with Specialization in Machine Learning\n2. B.Com. Finance with Minor in Computer Science"
  },
  {
    keywords: ['bsc', 'computer', 'science', 'cs', 'machine learning', 'ml', 'ai', 'programming', 'python', 'java', 'tensorflow'],
    answer: "B.Sc. Computer Science (Machine Learning Specialization):\nThis four-year undergraduate programme focuses on Core Programming, Data Structures, Artificial Intelligence, Machine Learning, Deep Learning, and TensorFlow. It prepares students for roles such as software developers, ML engineers, and data analysts. The Department of Computer Science is headed by Athira R S."
  },
  {
    keywords: ['bcom', 'commerce', 'finance', 'accounting', 'taxation', 'business', 'financial', 'fintech'],
    answer: "B.Com. Finance (with Minor in Computer Science):\nThis programme combines core business education, accounting, taxation, and financial management with modern computer science applications, digital banking, and FinTech. The department is headed by Chandralekha K S, who is also the Principal."
  },
  {
    keywords: ['nep', 'fyugp', '4 year', 'four year', 'honours', 'honors', 'research', 'exit', 'pg', 'postgraduate'],
    answer: "Four-Year Undergraduate Programme (FYUGP) Structure:\nUnder NEP 2020, students can exit after 3 years with a standard degree, or complete 4 years to earn an Honours degree or Honours with Research (which facilitates direct PhD registration). It also offers flexibility to change major and minor subjects in the second year."
  },
  {
    keywords: ['lab', 'labs', 'computer lab', 'computers', 'facility', 'facilities', 'library', 'books', 'hours', 'time', 'timings'],
    answer: "Facilities and Hours:\nWe have a fully equipped computer laboratory with individual systems for programming labs, and a library stocked with academic textbooks, reference papers, and digital resources.\nCollege timings: Monday to Friday, 10:00 AM to 3:30 PM."
  },
  {
    keywords: ['placement', 'placements', 'career', 'job', 'recruit', 'ibm', 'companies', 'guidance', 'cell', 'internship'],
    answer: "Careers and Placements:\nThe college has an active Career Guidance and Placement Cell that conducts regular training in resume building, interview preparation, and soft skills. Our graduates have successfully secured placements in leading technology companies (such as IBM), local software firms, and financial organizations."
  },
  {
    keywords: ['faculty', 'faculties', 'teacher', 'teachers', 'staff', 'principal', 'hod', 'team', 'member', 'members'],
    answer: "Faculty Members:\nPrincipal & HOD Commerce: Chandralekha K S\nHOD Computer Science: Athira R S\nAssistant Professors: Muhammed Roshan A, Remya S Das, Rakhi Gopan R, Reeja Vijayan, Shani Raj D, Sujitha I S\nLab Instructor: Lekshmi P"
  },
  {
    keywords: ['contact', 'email', 'phone', 'number', 'address', 'location', 'where', 'map', 'reach', 'mobile', 'whatsapp'],
    answer: "Contact Information:\nPhone: 0472 2878944\nWhatsApp: +91 9946667727\nEmail: uittholicode@gmail.com\nAddress: UIT Tholicode, Pulimoodu, Tholicode Panchayath, Nedumangad, Kerala, India."
  }
];

export default function ChatBot() {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hi! Welcome to the UIT Tholicode Assistant. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');
  const [botHi, setBotHi] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const modalRef = useRef(null);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setBotHi('Ask me a question!');
      setTimeout(() => setBotHi(''), 3000);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        handleClose();
      }
    };
    if (isMounted) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMounted]);

  const handleSendText = (text) => {
    if (!text.trim()) return;

    const userMessage = { from: 'user', text: text.trim() };
    setMessages(prev => [...prev, userMessage]);
    setIsTyping(true);

    const lower = text.toLowerCase();
    let botText = 'Sorry, I did not understand that. Try asking about admissions, courses, facilities, placements, or contact details.';

    if (['hi', 'hello', 'hey', 'greetings'].some(word => lower === word || lower.startsWith(word + ' '))) {
      botText = 'Hello! How can I assist you with information about UIT Tholicode?';
    } else {
      const cleaned = lower.replace(/[?.!,;:]/g, '');
      const queryWords = cleaned.split(/\s+/).filter(w => w.length > 1);
      
      let bestMatch = null;
      let maxScore = 0;
      
      FAQ_DATA.forEach(faq => {
        let score = 0;
        queryWords.forEach(word => {
          if (faq.keywords.includes(word)) {
            score += 2;
          } else if (faq.keywords.some(kw => kw.includes(word) || word.includes(kw))) {
            score += 1;
          }
        });
        if (score > maxScore) {
          maxScore = score;
          bestMatch = faq;
        }
      });

      if (maxScore > 0 && bestMatch) {
        botText = bestMatch.answer;
      }
    }

    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text: botText }]);
      setIsTyping(false);
    }, 800);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    handleSendText(input);
    setInput('');
  };

  const handleOpen = () => {
    setIsMounted(true);
    setTimeout(() => setIsVisible(true), 50);
  };

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => setIsMounted(false), 300);
  };

  return (
    <>
      {/* Floating Button */}
      <div
        className="fixed bottom-6 right-6 bg-blue-600 hover:bg-blue-700 p-3 rounded-full cursor-pointer shadow-lg animate-slow-bounce z-40"
        onClick={handleOpen}
      >
        <Bot className="text-white" />
        {botHi && (
          <div className="absolute w-28 -top-11 right-8 bg-white text-xs text-black px-3 py-2 rounded-xl shadow-md border border-slate-100 font-semibold">
            {botHi}
          </div>
        )}
      </div>

      {/* Chat Modal */}
      {isMounted && (
        <div
          ref={modalRef}
          className={`fixed sm:bottom-20 bottom-24 sm:right-6 right-6 sm:w-96 w-80 h-[460px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden z-50 transform transition-all duration-300 ease-in-out border border-slate-100 ${
            isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
          }`}
        >
          {/* Header */}
          <div className="flex justify-between items-center bg-blue-950 text-white p-4 rounded-t-2xl shadow-sm">
            <div className="flex items-center gap-2">
              <Bot className="w-5 h-5 text-blue-300" />
              <span className="font-bold text-sm tracking-wide">UIT Assistant</span>
            </div>
            <button onClick={handleClose} className="hover:bg-blue-900/50 p-1 rounded-full transition">
              <X className="w-4 h-4 cursor-pointer text-white" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.from === 'bot' ? 'justify-start' : 'justify-end'}`}>
                {msg.from === 'bot' && (
                  <div className="flex items-start space-x-2 max-w-[85%]">
                    <span className="p-1 bg-slate-100 rounded-full border border-slate-200"><Bot className="w-4 h-4 text-blue-600" /></span>
                    <div className="bg-white text-slate-800 text-xs px-3.5 py-2.5 rounded-2xl shadow-sm border border-slate-100 whitespace-pre-line leading-relaxed">
                      {msg.text}
                    </div>
                  </div>
                )}
                {msg.from === 'user' && (
                  <div className="flex items-start space-x-2 max-w-[85%]">
                    <div className="bg-blue-600 text-white text-xs px-3.5 py-2.5 rounded-2xl shadow-md font-medium leading-relaxed">
                      {msg.text}
                    </div>
                    <span className="p-1 bg-blue-50 rounded-full border border-blue-100"><User className="w-4 h-4 text-blue-600" /></span>
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-center gap-2 text-slate-400 text-xs animate-pulse pl-2">
                <span className="p-1 bg-slate-100 rounded-full border border-slate-200"><Bot className="w-4 h-4 text-blue-600" /></span>
                <span className="font-medium">Searching information...</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Suggestion Chips */}
          <div className="flex gap-2 overflow-x-auto px-4 py-2.5 bg-white border-t border-slate-100 scrollbar-none">
            {[
              'Courses Offered',
              'How to Apply',
              'Faculty Members',
              'Placements',
              'Contact Info',
              'Library & Labs'
            ].map((chip) => (
              <button
                key={chip}
                onClick={() => handleSendText(chip)}
                className="whitespace-nowrap px-3 py-1 bg-slate-50 text-slate-600 text-[10px] font-bold rounded-full border border-slate-200 hover:bg-blue-50 hover:text-blue-700 hover:border-blue-100 transition-all duration-200 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div className="flex border-t border-slate-100 px-4 py-3 bg-white items-center gap-2">
            <input
              type="text"
              className="flex-1 p-2 text-xs outline-none bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 text-slate-800 transition"
              placeholder="Ask about admissions, courses, labs..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            />
            <button
              className="bg-blue-600 text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:bg-blue-700 transition shadow-md shadow-blue-600/10 cursor-pointer"
              onClick={handleSend}
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Custom bounce animation */}
      <style>{`
        @keyframes slow-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-slow-bounce {
          animation: slow-bounce 3s infinite;
        }
        .scrollbar-none::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-none {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
