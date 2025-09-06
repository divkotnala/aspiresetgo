// src/components/TutorCard.jsx

import React from 'react';
import { Link } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

// A placeholder for the tutor's profile image
const placeholderAvatar = "https://via.placeholder.com/150";

const TutorCard = ({ tutor }) => {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 flex flex-col text-center items-center transform hover:-translate-y-2 transition-transform duration-300">
      <img 
        src={placeholderAvatar} 
        alt={tutor.fullName || "Tutor"} // We'll need to join this data later
        className="w-24 h-24 rounded-full object-cover mb-4 border-2 border-[#D4AF37]"
      />
      
      <h3 className="text-xl font-bold text-white">
        {/* We need to fetch the tutor's name from the profiles collection. Placeholder for now. */}
        Tutor Name 
      </h3>

      <p className="text-gray-400 text-sm mb-3">{tutor.headline || "Experienced Educator"}</p>

      <div className="flex items-center gap-1 text-yellow-400 mb-4">
        <FaStar />
        <span className="text-white font-bold">{tutor.rating.toFixed(1)}</span>
        <span className="text-gray-500 text-sm">({tutor.reviewCount || 0} reviews)</span>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mb-4">
        {tutor.subjects?.slice(0, 3).map((subject, index) => (
          <span key={index} className="bg-gray-800 text-gray-300 text-xs font-semibold px-2.5 py-1 rounded-full">
            {subject}
          </span>
        ))}
      </div>

      <p className="text-2xl font-bold text-white mb-5">
        ₹{tutor.hourlyRateOnline || 'N/A'} <span className="text-sm font-normal text-gray-500">/ hour</span>
      </p>

      <Link
        to={`/tutor/${tutor.tutorId}`}
        className="mt-auto w-full bg-[#D4AF37] text-black font-bold py-2 px-4 rounded-lg transition-transform duration-300 hover:scale-105 text-center"
      >
        View Profile
      </Link>
    </div>
  );
};

export default TutorCard;