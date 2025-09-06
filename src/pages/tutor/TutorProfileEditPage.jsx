// src/pages/tutor/TutorProfileEditPage.jsx

import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTutorProfile, updateTutorProfile } from '../../store/slices/tutorSlice';
import { storageApi } from '../../api/storage';

const TutorProfileEditPage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { profile, status, error } = useSelector((state) => state.tutors.selectedTutor);

    const [formData, setFormData] = useState({ headline: '', aboutMe: '' });
    const [profileImageFile, setProfileImageFile] = useState(null);
    const [currentImageUrl, setCurrentImageUrl] = useState(null);
    const [message, setMessage] = useState('');

    // 1. Fetch the tutor's profile when the component loads
    useEffect(() => {
        if (user && user.role === 'tutor') {
            dispatch(fetchTutorProfile(user.$id));
        }
    }, [dispatch, user]);

    // 2. Pre-fill the form once the profile data is loaded
    useEffect(() => {
        if (profile) {
            setFormData({
                headline: profile.headline || '',
                aboutMe: profile.aboutMe || '',
            });
            if (profile.profileImageId) {
                setCurrentImageUrl(storageApi.getFilePreview(profile.profileImageId));
            }
        }
    }, [profile]);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        setProfileImageFile(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        let dataToUpdate = { ...formData };

        if (!user) {
            setMessage('Error: Not logged in.');
            return;
        }

        try {
            // 3. If a new file is selected, upload it first
            if (profileImageFile) {
                const uploadedFile = await storageApi.uploadFile(profileImageFile, 'profile_pictures', user.$id);
                // Add the new file ID to our update object
                dataToUpdate.profileImageId = uploadedFile.$id;
            }

            // 4. Dispatch the update action with all the data
            await dispatch(updateTutorProfile({ tutorId: user.$id, data: dataToUpdate })).unwrap();
            setMessage('Profile updated successfully!');

        } catch (err) {
            setMessage(`Failed to update profile: ${err.message}`);
        }
    };

    return (
        <div className="bg-black/93 text-white min-h-screen p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-[#D4AF37] mb-8">Edit Your Tutor Profile</h1>
                
                <form onSubmit={handleSubmit} className="bg-gray-900 p-8 rounded-lg shadow-lg">
                    {/* Profile Picture Section */}
                    <div className="mb-6">
                        <label className="block text-lg font-semibold mb-2 text-gray-400">Profile Picture</label>
                        <div className="flex items-center gap-6">
                            <img 
                                src={currentImageUrl || 'https://via.placeholder.com/150'} 
                                alt="Profile"
                                className="w-24 h-24 rounded-full object-cover border-2 border-gray-700"
                            />
                            <input type="file" onChange={handleFileChange} className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#D4AF37] file:text-black hover:file:bg-yellow-500" />
                        </div>
                    </div>

                    {/* Headline Section */}
                    <div className="mb-6">
                        <label htmlFor="headline" className="block text-lg font-semibold mb-2 text-gray-400">Headline</label>
                        <input type="text" id="headline" name="headline" value={formData.headline} onChange={handleInputChange} placeholder="e.g., Expert Maths Tutor for CBSE Class 12" className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:ring-[#D4AF37] focus:border-[#D4AF37]" />
                    </div>

                    {/* About Me Section */}
                    <div className="mb-6">
                        <label htmlFor="aboutMe" className="block text-lg font-semibold mb-2 text-gray-400">About Me</label>
                        <textarea id="aboutMe" name="aboutMe" value={formData.aboutMe} onChange={handleInputChange} rows="6" placeholder="Tell students about your teaching style, experience, and qualifications." className="w-full bg-gray-800 border border-gray-700 rounded-lg p-3 focus:ring-[#D4AF37] focus:border-[#D4AF37]"></textarea>
                    </div>

                    <div className="flex justify-end items-center">
                        {message && <p className="text-sm text-green-400 mr-4">{message}</p>}
                        <button type="submit" disabled={status === 'loading'} className="bg-[#D4AF37] text-black font-bold py-3 px-8 rounded-lg transition-transform duration-300 hover:scale-105 disabled:bg-gray-600 disabled:cursor-not-allowed">
                            {status === 'loading' ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default TutorProfileEditPage;