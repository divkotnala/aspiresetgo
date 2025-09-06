import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTutorBookings, markAttendance } from '../../store/slices/bookingSlice';
import { Link } from 'react-router-dom';
import { FaCalendarAlt, FaUsers } from 'react-icons/fa';

/**
 * A sub-component to render a single row in the bookings table.
 */
const BookingRow = ({ booking }) => {
    const dispatch = useDispatch();

    const formattedDate = new Date(booking.classTime).toLocaleString('en-IN', {
        dateStyle: 'long',
        timeStyle: 'short',
    });

    const getStatusClass = (status) => {
        switch (status) {
            case 'confirmed': return 'bg-green-500/20 text-green-400';
            case 'completed': return 'bg-blue-500/20 text-blue-400';
            case 'requested': return 'bg-yellow-500/20 text-yellow-400';
            case 'cancelled': return 'bg-red-500/20 text-red-400';
            default: return 'bg-gray-500/20 text-gray-400';
        }
    };

    const canMarkAttendance = booking.status === 'confirmed' && new Date(booking.classTime) < new Date();

    const handleMarkAttendance = () => {
        if (window.confirm('Are you sure you want to mark this class as completed?')) {
            dispatch(markAttendance(booking.$id));
        }
    };

    return (
        <tr className="border-b border-gray-800 hover:bg-gray-800/50">
            <td className="p-4">
                <p className="font-semibold text-white">{formattedDate}</p>
                <p className="text-sm text-gray-400 capitalize">{booking.bookingType.replace('_', ' ')}</p>
            </td>
            <td className="p-4 text-gray-300">
                Student ID: {booking.studentId}
            </td>
            <td className="p-4 text-center">
                <span className={`px-3 py-1 text-xs font-bold rounded-full capitalize ${getStatusClass(booking.status)}`}>
                    {booking.status}
                </span>
            </td>
            <td className="p-4 text-right">
                {canMarkAttendance ? (
                    <button 
                        onClick={handleMarkAttendance}
                        className="bg-green-600 text-white text-xs font-bold py-2 px-3 rounded-lg hover:bg-green-700 transition-colors"
                    >
                        Mark as Completed
                    </button>
                ) : (
                    <Link to="#" className="text-gray-500 hover:text-[#D4AF37] text-sm font-semibold">View Details</Link>
                )}
            </td>
        </tr>
    );
};

/**
 * The main dashboard component for tutors.
 */
const TutorDashboard = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { bookings, status } = useSelector((state) => state.bookings);

    useEffect(() => {
        if (user) {
            dispatch(fetchTutorBookings(user.$id));
        }
    }, [dispatch, user]);

    return (
        <div className="bg-gray-900 p-6 rounded-lg shadow-lg">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#D4AF37] flex items-center gap-3">
                    <FaCalendarAlt /> My Class Schedule
                </h2>
                {/* --- THIS IS THE UPDATED PART --- */}
                <Link 
                    to="/tutor/batches"
                    className="flex items-center gap-2 bg-gray-800 text-[#D4AF37] font-bold py-2 px-4 rounded-lg transition-all duration-300 hover:bg-[#D4AF37] hover:text-black"
                >
                    <FaUsers /> Manage Group Classes
                </Link>
            </div>

            {status === 'loading' && <p className="text-center text-gray-400 py-10">Loading your schedule...</p>}
            {status === 'succeeded' && (
                bookings.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-800 text-xs text-gray-400 uppercase">
                                <tr>
                                    <th className="p-4 font-semibold">Date & Class Type</th>
                                    <th className="p-4 font-semibold">Student</th>
                                    <th className="p-4 font-semibold text-center">Status</th>
                                    <th className="p-4 font-semibold text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {bookings.map(booking => <BookingRow key={booking.$id} booking={booking} />)}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="text-center py-10 border-2 border-dashed border-gray-800 rounded-lg">
                        <FaCalendarAlt className="mx-auto text-4xl text-gray-600 mb-4" />
                        <h3 className="text-xl font-semibold text-white">No Classes Scheduled</h3>
                        <p className="text-gray-500 mt-2">Your scheduled classes will appear here once they are booked by students.</p>
                    </div>
                )
            )}
        </div>
    );
};

export default TutorDashboard;