const { Client, Databases, ID } = require('node-appwrite');
const Razorpay = require('razorpay');
const crypto = require('crypto');

// --- Logic to create a Razorpay order ---
async function createOrderLogic(databases, razorpay, data) {
    const { bookingId, amount } = data;
    if (!bookingId || !amount) throw new Error("Booking ID and amount are required.");

    const options = {
        amount: amount * 100, // Amount in the smallest currency unit (e.g., paise)
        currency: "INR",
        receipt: `receipt_booking_${bookingId}`
    };

    const order = await razorpay.orders.create(options);
    
    // Create a corresponding payment document in our database
    await databases.createDocument(
        process.env.APPWRITE_DATABASE_ID,
        process.env.PAYMENTS_COLLECTION_ID,
        ID.unique(),
        {
            bookingId: bookingId,
            studentId: data.studentId, // We'll pass this from the frontend
            amount: amount,
            razorpayOrderId: order.id,
            status: 'created',
        }
    );

    return { success: true, order };
}

// --- Logic to verify a payment signature ---
async function verifyPaymentLogic(databases, data) {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = data.razorpayResponse;
    const bookingId = data.bookingId;
    
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
        .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
        .update(body.toString())
        .digest('hex');
    
    if (expectedSignature === razorpay_signature) {
        // Signature is valid, payment is legitimate.
        // Find the payment document to update its status.
        const paymentDocs = await databases.listDocuments(
            process.env.APPWRITE_DATABASE_ID,
            process.env.PAYMENTS_COLLECTION_ID,
            [`equal("razorpayOrderId", "${razorpay_order_id}")`]
        );

        if (paymentDocs.total > 0) {
            const paymentId = paymentDocs.documents[0].$id;
            await databases.updateDocument(
                process.env.APPWRITE_DATABASE_ID,
                process.env.PAYMENTS_COLLECTION_ID,
                paymentId,
                { status: 'paid', razorpayPaymentId: razorpay_payment_id }
            );
        }

        // Also update the original booking to 'confirmed'
        await databases.updateDocument(
            process.env.APPWRITE_DATABASE_ID,
            process.env.BOOKINGS_COLLECTION_ID,
            bookingId,
            { status: 'confirmed' }
        );

        return { success: true, message: "Payment verified successfully." };
    } else {
        throw new Error("Payment verification failed. Signature mismatch.");
    }
}


// --- Main Router Function ---
module.exports = async (req, res) => {
    const client = new Client();
    const databases = new Databases(client);

    if (!process.env.APPWRITE_FUNCTION_ENDPOINT || !process.env.APPWRITE_FUNCTION_PROJECT_ID || !process.env.APPWRITE_FUNCTION_API_KEY) {
        throw new Error("Server configuration error.");
    }
    client
        .setEndpoint(process.env.APPWRITE_FUNCTION_ENDPOINT)
        .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
        .setKey(process.env.APPWRITE_FUNCTION_API_KEY);

    const razorpay = new Razorpay({
        key_id: process.env.RAZORPAY_KEY_ID,
        key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    try {
        const { task, data } = JSON.parse(req.payload || '{}');
        let result;

        switch (task) {
            case 'create-order':
                result = await createOrderLogic(databases, razorpay, data);
                break;
            case 'verify-payment':
                result = await verifyPaymentLogic(databases, data);
                break;
            default:
                throw new Error(`Unknown task: ${task}`);
        }
        res.json(result);
    } catch (e) {
        console.error(e);
        res.json({ success: false, message: e.message }, 500);
    }
};