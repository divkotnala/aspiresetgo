// src/pages/TutorProfilePage.jsx

import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTutorProfile } from '../store/slices/tutorSlice';
import { FaStar, FaBook, FaClipboardList, FaRupeeSign, FaUserTie } from 'react-icons/fa';

const placeholderAvatar = "https://via.placeholder.com/150";

const ReviewCard = ({ review }) => {
    // A helper to render star icons based on the rating
    const renderStars = (rating) => {
        return Array(5).fill(0).map((_, i) => (
            <FaStar key={i} className={i < rating ? 'text-yellow-400' : 'text-gray-600'} />
        ));
    };

    return (
        <div className="bg-gray-800 p-4 rounded-lg border border-gray-700">
            <div className="flex items-center mb-2">
                {renderStars(review.rating)}
            </div>
            <p className="text-gray-300 italic mb-3">"{review.comment}"</p>
            <p className="text-right text-sm text-gray-500">- Student</p> 
            {/* We'll need to join user data to get student names later */}
        </div>
    );
};

const TutorProfilePage = () => {
    const { tutorId } = useParams();
    const dispatch = useDispatch();
    const { profile, reviews, status, error } = useSelector((state) => state.tutors.selectedTutor);

    useEffect(() => {
        if (tutorId) {
            dispatch(fetchTutorProfile(tutorId));
        }
    }, [dispatch, tutorId]);

    if (status === 'loading') {
        return <div className="min-h-screen flex items-center justify-center bg-black/93 text-white">Loading Profile...</div>;
    }

    if (status === 'failed') {
        return <div className="min-h-screen flex items-center justify-center bg-black/93 text-red-500">Error: {error}</div>;
    }

    if (!profile) {
        return <div className="min-h-screen flex items-center justify-center bg-black/93 text-white">Tutor not found.</div>;
    }

    return (
        <div className="bg-black text-white min-h-screen">
            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* --- Profile Header --- */}
                <div className="bg-gray-900 rounded-lg p-8 md:flex gap-8 items-center border-b-4 border-[#D4AF37]">
                    <img src={placeholderAvatar} alt={profile.fullName} className="w-32 h-32 rounded-full mx-auto md:mx-0 border-4 border-gray-700"/>
                    <div className="text-center md:text-left mt-4 md:mt-0">
                        <h1 className="text-4xl font-bold text-white">{profile.fullName}</h1>
                        <p className="text-xl text-gray-400 mt-1">{profile.headline}</p>
                        <div className="flex items-center gap-2 text-yellow-400 mt-2 justify-center md:justify-start">
                            <FaStar />
                            <span className="text-white font-bold text-lg">{profile.rating.toFixed(1)}</span>
                            <span className="text-gray-500">({reviews.length} reviews)</span>
                        </div>
                    </div>
                    <div className="md:ml-auto mt-6 md:mt-0 text-center">
                        <Link to="#" className="bg-[#D4AF37] text-black font-bold py-3 px-8 rounded-lg transition-transform duration-300 hover:scale-105">
                            Book Free Demo
                        </Link>
                    </div>
                </div>

                {/* --- Profile Body (2-column layout) --- */}
                <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Left Column (Main Content) */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* About Me */}
                        <div className="bg-gray-900 p-6 rounded-lg">
                            <h2 className="text-2xl font-bold text-[#D4AF37] mb-4">About Me</h2>
                            <p className="text-gray-300 leading-relaxed whitespace-pre-line">{profile.aboutMe || "No bio provided."}</p>
                        </div>

                        {/* Student Reviews */}
                        <div className="bg-gray-900 p-6 rounded-lg">
                            <h2 className="text-2xl font-bold text-[#D4AF37] mb-4">Student Reviews</h2>
                            <div className="space-y-4">
                                {reviews.length > 0 ? (
                                    reviews.map(review => <ReviewCard key={review.$id} review={review} />)
                                ) : (
                                    <p className="text-gray-500">No reviews yet.</p>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column (Sidebar) */}
                    <div className="space-y-8">
                        <div className="bg-gray-900 p-6 rounded-lg">
                            <h3 className="text-xl font-bold text-[#D4AF37] mb-4">Subjects Taught</h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.subjects.map(sub => <span key={sub} className="bg-gray-800 text-gray-300 text-sm font-semibold px-3 py-1 rounded-full">{sub}</span>)}
                            </div>
                        </div>
                        <div className="bg-gray-900 p-6 rounded-lg">
                             <h3 className="text-xl font-bold text-[#D4AF37] mb-4">Boards Covered</h3>
                            <div className="flex flex-wrap gap-2">
                                {profile.boards.map(board => <span key={board} className="bg-gray-800 text-gray-300 text-sm font-semibold px-3 py-1 rounded-full">{board}</span>)}
                            </div>
                        </div>
                         <div className="bg-gray-900 p-6 rounded-lg space-y-3 text-gray-300">
                             <div className="flex items-center gap-3"><FaUserTie className="text-[#D4AF37]" /><span>{profile.experience} years of experience</span></div>
                             <div className="flex items-center gap-3"><FaRupeeSign className="text-[#D4AF37]" /><span>{profile.hourlyRateOnline} / hour (Online)</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TutorProfilePage;