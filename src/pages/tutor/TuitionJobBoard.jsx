import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchOpenTuitionRequests } from '../../store/slices/tuitionRequestSlice';
import { FaMapMarkerAlt, FaBook, FaUserGraduate, FaInfoCircle } from 'react-icons/fa';
import { functionsApi } from '../../api/functions'; // 1. Import our new functions API

const TuitionRequestCard = ({ request }) => {
    const [isLoading, setIsLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [hasApplied, setHasApplied] = useState(false);

    const handleApplyClick = async () => {
        setIsLoading(true);
        setMessage('');
        try {
            // 2. Call the API function
            const result = await functionsApi.executeApplyForTuition(request.$id);
            setMessage(result.message); // Show success message from the function
            setHasApplied(true); // Disable the button after successful application
        } catch (error) {
            setMessage(error.message || 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 flex flex-col">
            <h3 className="text-xl font-bold text-white mb-2">{request.subject} Tutor Needed</h3>
            <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                <FaMapMarkerAlt /> <span>{request.location}</span>
            </div>
            
            <div className="space-y-3 text-gray-300 mb-6">
                <div className="flex items-center gap-3"><FaUserGraduate className="text-[#D4AF37]" /><span>For: {request.studentName} (Class {request.class})</span></div>
                <div className="flex items-center gap-3"><FaBook className="text-[#D4AF37]" /><span>Subject: {request.subject}</span></div>
                {request.notes && <div className="flex items-start gap-3"><FaInfoCircle className="text-[#D4AF37] mt-1" /><span>Notes: {request.notes}</span></div>}
            </div>

            <button
                onClick={handleApplyClick}
                disabled={isLoading || hasApplied}
                className="mt-auto w-full bg-[#D4AF37] text-black font-bold py-2 px-4 rounded-lg transition-transform duration-300 hover:scale-105 text-center disabled:bg-gray-600 disabled:cursor-not-allowed disabled:scale-100"
            >
                {isLoading ? 'Applying...' : hasApplied ? 'Interest Sent' : 'Express Interest'}
            </button>
            {message && <p className={`text-center text-sm mt-2 ${hasApplied ? 'text-green-400' : 'text-red-500'}`}>{message}</p>}
        </div>
    );
};


const TuitionJobBoard = () => {
    const dispatch = useDispatch();
    const { requests, status } = useSelector((state) => state.tuitionRequests);

    useEffect(() => {
        dispatch(fetchOpenTuitionRequests());
    }, [dispatch]);
    
    // The rest of this component remains exactly the same
    return (
        <div className="min-h-screen bg-black/93 text-white p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-4xl font-bold text-center text-[#D4AF37] mb-8">Home Tuition Job Board</h1>
                <p className="text-center text-gray-400 max-w-2xl mx-auto mb-10">
                    Browse available home tuition requests submitted by parents. Express your interest to be considered by our academic counsellors.
                </p>

                {status === 'loading' && <p className="text-center text-gray-400">Loading open requests...</p>}
                {status === 'succeeded' && (
                    requests.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {requests.map(req => <TuitionRequestCard key={req.$id} request={req} />)}
                        </div>
                    ) : (
                        <div className="text-center py-10 border-2 border-dashed border-gray-800 rounded-lg">
                            <h3 className="text-xl font-semibold text-white">No Open Requests</h3>
                            <p className="text-gray-500 mt-2">There are currently no new home tuition requests. Please check back later.</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default TuitionJobBoard;