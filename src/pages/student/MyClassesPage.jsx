import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchStudentBookings } from '../../store/slices/bookingSlice';
import PaymentButton from '../../components/PaymentButton';
import { FaBookReader } from 'react-icons/fa';

const MyClassesPage = () => {
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);
    const { bookings, status } = useSelector((state) => state.bookings);

    const handlePaymentSuccess = () => {
        // After a successful payment, refetch the bookings to update their status
        if(user) {
            dispatch(fetchStudentBookings(user.$id));
        }
    };

    useEffect(() => {
        if (user) {
            dispatch(fetchStudentBookings(user.$id));
        }
    }, [dispatch, user]);

    return (
        <div className="min-h-screen bg-black/93 text-white p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold text-[#D4AF37] mb-8 flex items-center gap-4">
                    <FaBookReader /> My Classes
                </h1>

                <div className="space-y-6">
                    {status === 'loading' && <p>Loading your classes...</p>}
                    {status === 'succeeded' && bookings.length > 0 ? (
                        bookings.map(booking => (
                            <div key={booking.$id} className="bg-gray-900 p-6 rounded-lg flex flex-col md:flex-row justify-between items-center gap-4">
                                <div>
                                    <p className="text-sm text-gray-400">Tutor ID: {booking.tutorId}</p>
                                    <h2 className="text-xl font-bold text-white">Class on {new Date(booking.classTime).toLocaleDateString('en-IN')}</h2>
                                    <p className="text-gray-300">Time: {new Date(booking.classTime).toLocaleTimeString('en-IN')}</p>
                                </div>
                                <div className="w-full md:w-auto text-center">
                                    {booking.status === 'requested' && (
                                        <PaymentButton 
                                            bookingId={booking.$id}
                                            amount={booking.amount}
                                            studentId={booking.studentId}
                                            onPaymentSuccess={handlePaymentSuccess}
                                        />
                                    )}
                                    {booking.status === 'confirmed' && (
                                        <a href={booking.googleMeetLink || '#'} target="_blank" rel="noopener noreferrer" className="inline-block bg-blue-600 text-white font-bold py-2 px-6 rounded-lg">
                                            Join Class
                                        </a>
                                    )}
                                     {booking.status === 'completed' && (
                                        <p className="font-semibold text-green-400">Class Completed</p>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        status === 'succeeded' && <p>You haven't booked any classes yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyClassesPage;