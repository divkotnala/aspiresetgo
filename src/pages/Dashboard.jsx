import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { logoutUser } from '../store/slices/authSlice';
import { useNavigate, Link } from 'react-router-dom';
import TutorDashboard from './tutor/TutorDashboard';
import StudentDashboard from './student/StudentDashboard';

const Dashboard = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { user } = useSelector((state) => state.auth);

    const handleLogout = () => {
        dispatch(logoutUser());
        navigate('/login');
    };

    const renderDashboardContent = () => {
        if (!user) return <div>Loading...</div>;
        switch (user.role) {
            case 'tutor':
                return <TutorDashboard />;
            case 'student':
                return <StudentDashboard />;
            // Add a case for 'counsellor' later
            default:
                return <div>Unknown user role. Please contact support.</div>;
        }
    };
    
    // Helper to render navigation links specific to the user's role
    const renderNavLinks = () => {
        if (!user) return null;

        if (user.role === 'student') {
            return (
                <Link to="/my-classes" className="bg-[#D4AF37] text-black font-bold py-2 px-4 rounded-lg transition-transform duration-300 hover:scale-105">
                    My Classes
                </Link>
            );
        }
        // Tutors have their navigation links inside the TutorDashboard component
        return null;
    };

    return (
        <div className="min-h-screen bg-black/93 text-white p-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-6 flex-wrap gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-white">
                            Welcome, <span className="text-[#D4AF37]">{user?.fullName}</span>!
                        </h1>
                        <p className="text-gray-500">This is your central hub for all your activities.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        {renderNavLinks()}
                        <button 
                            onClick={handleLogout}
                            className="bg-transparent border-2 border-gray-700 text-gray-400 font-bold py-2 px-6 rounded-lg transition-all duration-300 hover:bg-gray-800 hover:text-white"
                        >
                            Logout
                        </button>
                    </div>
                </div>

                {/* Render the role-specific dashboard content */}
                {renderDashboardContent()}
            </div>
        </div>
    );
};

export default Dashboard;