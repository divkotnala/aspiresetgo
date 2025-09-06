import React, { useState } from "react";
import { Link } from 'react-router-dom';
import { Typewriter } from 'react-simple-typewriter';
import img1 from "../assets/img1bg.png";

// Icons
import { FaUserGraduate, FaComments, FaDesktop, FaBookOpen, FaChartLine, FaQuestionCircle, FaChevronDown, FaChevronUp } from 'react-icons/fa';

// Accordion Item Component for the FAQ
const AccordionItem = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-gray-900 rounded-lg mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center text-left p-4 font-bold text-lg"
      >
        <span>{question}</span>
        {isOpen ? <FaChevronUp className="text-[#D4AF37]" /> : <FaChevronDown className="text-[#D4AF37]" />}
      </button>
      {isOpen && <div className="p-4 pt-0 text-gray-400">{answer}</div>}
    </div>
  );
};


const HomePage = () => {
  const faqData = [
    {
      question: "What subjects do you cover?",
      answer: "We provide comprehensive tutoring for all subjects from Class 1 to Class 12, across all major boards (CBSE, ICSE, etc.). This includes core subjects like Mathematics, Science (Physics, Chemistry, Biology), Social Studies, English, and Hindi. Additionally, we offer specialized coaching for competitive exams such as JEE, NEET, and Olympiads."
    },
    {
      question: "Are the classes online or offline?",
      answer: "We offer both high-quality online classes and expert home tutors in the Delhi region, providing you with flexible learning options."
    },
    {
      question: "How do you track student performance?",
      answer: "Each student gets access to a personal dashboard with a performance tracker. It monitors test scores, completed assignments, and areas of improvement, which is regularly discussed in parent-tutor meetings."
    }
  ];

  return (
    <>
      {/* === HERO SECTION === */}
      <section className="m-0 p-8 w-full h-auto lg:h-[calc(100vh-85px)] flex flex-col lg:flex-row items-center justify-center">
        <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left gap-6 mt-10 lg:mt-0">
          <h1 className="text-[#D4AF37] text-4xl lg:text-5xl font-bold min-h-[120px] md:min-h-[150px]">
            AspireSetGO Provides:{" "}
            <span className="text-gray-200">
              <Typewriter
                words={[
                  'Expert Home Tutors In Delhi.',
                  '1 On 1 Doubt Solving.',
                  'Study Material & Resources.',
                  'Expert Guidance at Every Step.'
                ]}
                loop
                cursor
                cursorStyle='_'
                typeSpeed={100}
                deleteSpeed={80}
                delaySpeed={800}
              />
            </span>
          </h1>
          <p className="text-gray-400 max-w-lg">
            Unlock your potential with expert guidance from IITians & NITians, 24/7 doubt solving, and a learning experience designed for you.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link to="/signup" className="bg-[#D4AF37] text-black font-bold py-3 px-6 sm:px-8 rounded-lg transition-transform duration-300 hover:scale-105 hover:bg-yellow-500">
              Book Free Demo
            </Link>
            <a href="https://t.me/Studentdoubt_bot" target="_blank" rel="noopener noreferrer" className="bg-transparent border-2 border-gray-400 text-gray-300 font-semibold py-3 px-8 rounded-lg transition-all duration-300 hover:bg-gray-300 hover:text-black hover:border-gray-300 text-center">
              Ask a Doubt on Telegram
            </a>
          </div>
        </div>
        <div className="flex-1 mt-10 lg:mt-0 flex justify-center">
          <img src={img1} alt="Student Learning" width="350" className="rounded-lg shadow-2xl shadow-yellow-500/20" />
        </div>
      </section>

      {/* "Why Choose Us?" Section */}
      <section className="py-20 px-4 bg-black">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#D4AF37]">Why AspireSetGO?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 max-w-7xl mx-auto">
            <div className="bg-gray-900 p-6 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300"><FaUserGraduate className="text-5xl text-[#D4AF37] mx-auto mb-4" /><h3 className="text-xl font-bold mb-2">Professional Home Tutors</h3><p className="text-gray-400">Experience dedicated learning with our highly professional and verified home tutors.</p></div>
            <div className="bg-gray-900 p-6 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300"><FaComments className="text-5xl text-[#D4AF37] mx-auto mb-4" /><h3 className="text-xl font-bold mb-2">1-on-1 Doubt Solving</h3><p className="text-gray-400">Get instant, face-to-face solutions for your doubts 24/7 with our expert tutors.</p></div>
            <div className="bg-gray-900 p-6 rounded-lg text-center transform hover:-translate-y-2 transition-transform duration-300"><FaChartLine className="text-5xl text-[#D4AF37] mx-auto mb-4" /><h3 className="text-xl font-bold mb-2">Personalized Attention</h3><p className="text-gray-400">We create custom learning plans and track your performance for guaranteed improvement.</p></div>
        </div>
      </section>

      {/* "Our Core Features" Section */}
      <section className="py-20 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#D4AF37]">Our Core Features</h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4"><div className="bg-[#D4AF37] p-3 rounded-full mt-1"><FaDesktop className="text-xl text-black" /></div><div><h3 className="text-xl font-bold">High-Quality Live Classes</h3><p className="text-gray-400">Engage in interactive online classes that are as effective as offline learning.</p></div></div>
            <div className="flex items-start gap-4"><div className="bg-[#D4AF37] p-3 rounded-full mt-1"><FaUserGraduate className="text-xl text-black" /></div><div><h3 className="text-xl font-bold">Personalised Learning</h3><p className="text-gray-400">Benefit from tailored study plans and the expertise of our dedicated in-home tutors.</p></div></div>
            <div className="flex items-start gap-4"><div className="bg-[#D4AF37] p-3 rounded-full mt-1"><FaBookOpen className="text-xl text-black" /></div><div><h3 className="text-xl font-bold">Free Study Materials</h3><p className="text-gray-400">Access a comprehensive library of notes, practice questions, and mock tests.</p></div></div>
            <div className="flex items-start gap-4"><div className="bg-[#D4AF37] p-3 rounded-full mt-1"><FaQuestionCircle className="text-xl text-black" /></div><div><h3 className="text-xl font-bold">No-Judgment Doubt Solving</h3><p className="text-gray-400">Ask any doubt, anytime. We don't judge your questions, we just solve them.</p></div></div>
        </div>
      </section>

       {/* Testimonials Section */}
      <section className="py-20 px-4 bg-black">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#D4AF37]">What Our Students Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-900 p-6 rounded-lg"><p className="text-gray-300 italic">"The 24/7 doubt support is life-changing. I got help on a tough problem at 2 AM right before my exam. Incredible!"</p><p className="text-right mt-4 font-bold text-[#D4AF37]">- Shivam S.</p></div>
            <div className="bg-gray-900 p-6 rounded-lg"><p className="text-gray-300 italic">"My tutor is more like a mentor. I can ask any silly doubt without hesitation. Studying has become fun for the first time!"</p><p className="text-right mt-4 font-bold text-[#D4AF37]">- Priya K.</p></div>
            <div className="bg-gray-900 p-6 rounded-lg"><p className="text-gray-300 italic">"As a parent, the detailed performance reports are exceptional. I can see a clear improvement in my son's confidence and grades."</p><p className="text-right mt-4 font-bold text-[#D4AF37]">- Anjali's Parent</p></div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4">
        <h2 className="text-3xl font-bold text-center mb-12 text-[#D4AF37]">Frequently Asked Questions</h2>
        <div className="max-w-3xl mx-auto">{faqData.map((faq, index) => (<AccordionItem key={index} question={faq.question} answer={faq.answer} />))}</div>
      </section>

      {/* === FINAL CTA SECTION === */}
      <section id="demo-booking-section" className="py-20 px-4 text-center bg-gray-900/50">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to Start Your Success Story?</h2>
        <p className="text-gray-400 max-w-2xl mx-auto mb-8">Join hundreds of students who are achieving their academic goals with AspireSetGO. Your free demo class is just one click away.</p>
        <Link to="/signup" className="bg-[#D4AF37] text-black font-bold py-4 px-6 sm:px-10 rounded-lg transition-transform duration-300 hover:scale-105 hover:bg-yellow-500 text-lg">
          Sign Up to Book a Demo
        </Link>
      </section>
    </>
  );
}

export default HomePage;