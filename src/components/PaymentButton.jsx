import React, { useState } from 'react';
import useRazorpay from "react-razorpay";
import { functionsApi } from '../api/functions';
import { useSelector } from 'react-redux';

const PaymentButton = ({ bookingId, amount, studentId, onPaymentSuccess }) => {
    const Razorpay = useRazorpay();
    const { user } = useSelector((state) => state.auth);
    const [isLoading, setIsLoading] = useState(false);

    const handlePayment = async () => {
        setIsLoading(true);

        try {
            // 1. Create the order on our server
            const result = await functionsApi.createRazorpayOrder({
                bookingId,
                amount,
                studentId,
            });

            if (!result.success) {
                throw new Error(result.message || 'Failed to create order.');
            }

            const order = result.order;

            // 2. Configure and open the Razorpay checkout modal
            const options = {
                key: import.meta.env.VITE_RAZORPAY_KEY_ID, // Get public key from .env
                amount: order.amount,
                currency: order.currency,
                name: "AspireSetGO",
                description: `Payment for Booking #${bookingId}`,
                order_id: order.id,
                // 3. This handler is called when payment is successful
                handler: async function (response) {
                    try {
                        await functionsApi.verifyRazorpayPayment({
                            razorpayResponse: response,
                            bookingId: bookingId,
                        });
                        alert("Payment successful!");
                        onPaymentSuccess(); // Notify parent component of success
                    } catch (error) {
                        alert(`Payment verification failed: ${error.message}`);
                    }
                },
                prefill: {
                    name: user.fullName,
                    email: user.email,
                },
                theme: {
                    color: "#D4AF37",
                },
            };
            
            const rzp = new Razorpay(options);
            rzp.open();

        } catch (error) {
            alert(`Error: ${error.message}`);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handlePayment}
            disabled={isLoading}
            className="w-full bg-[#D4AF37] text-black font-bold py-2 px-4 rounded-lg transition-transform duration-300 hover:scale-105 text-center disabled:bg-gray-600 disabled:cursor-not-allowed"
        >
            {isLoading ? 'Processing...' : `Pay ₹${amount}`}
        </button>
    );
};

export default PaymentButton;