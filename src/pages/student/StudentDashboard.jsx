// src/pages/student/StudentDashboard.jsx
import React from 'react';
import { FaBookReader } from 'react-icons/fa';

const StudentDashboard = () => {
    return (
        <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-3">
                <FaBookReader /> My Student Dashboard
            </h2>
            <p className="text-gray-400 mt-4">
                Welcome! Your class schedule and learning materials will appear here soon.
            </p>
            {/* We will build out this component in a later section */}
        </div>
    );
};

export default StudentDashboard;