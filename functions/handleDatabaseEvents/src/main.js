const { Client, Databases } = require('node-appwrite');

// --- Logic for onBookingComplete ---
async function handleBookingUpdate(databases, booking) {
    if (booking.status === 'completed') {
        const tutorId = booking.tutorId;
        await databases.updateDocument(
            process.env.APPWRITE_DATABASE_ID,
            process.env.TUTOR_DETAILS_COLLECTION_ID,
            tutorId,
            { classesTaught: Databases.increment(1) }
        );
        console.log(`Incremented class count for tutor ${tutorId}`);
    }
}

// --- Logic for onReviewCreate ---
async function handleReviewCreate(databases, review) {
    const { tutorId, rating } = review;
    const tutorDetails = await databases.getDocument(
        process.env.APPWRITE_DATABASE_ID,
        process.env.TUTOR_DETAILS_COLLECTION_ID,
        tutorId
    );
    
    const newReviewCount = (tutorDetails.reviewCount || 0) + 1;
    const newRatingSum = (tutorDetails.ratingSum || 0) + rating;
    const newAverageRating = newRatingSum / newReviewCount;

    await databases.updateDocument(
        process.env.APPWRITE_DATABASE_ID,
        process.env.TUTOR_DETAILS_COLLECTION_ID,
        tutorId,
        {
            reviewCount: newReviewCount,
            ratingSum: newRatingSum,
            averageRating: newAverageRating.toFixed(2),
        }
    );
    console.log(`Updated ratings for tutor ${tutorId}`);
}


// --- Main Router Function ---
module.exports = async (req, res) => {
    const client = new Client();
    const databases = new Databases(client);

    if (!process.env.APPWRITE_FUNCTION_ENDPOINT || !process.env.APPWRITE_FUNCTION_PROJECT_ID || !process.env.APPWRITE_FUNCTION_API_KEY) {
        throw new Error("Environment variables are not set.");
    }

    client
        .setEndpoint(process.env.APPWRITE_FUNCTION_ENDPOINT)
        .setProject(process.env.APPWRITE_FUNCTION_PROJECT_ID)
        .setKey(process.env.APPWRITE_FUNCTION_API_KEY);

    try {
        const eventData = JSON.parse(req.variables['APPWRITE_FUNCTION_EVENT_DATA']);
        const collectionId = eventData.$collectionId;

        // Use the collection ID to decide which logic to run
        switch (collectionId) {
            case process.env.BOOKINGS_COLLECTION_ID:
                await handleBookingUpdate(databases, eventData);
                break;
            case process.env.REVIEWS_COLLECTION_ID:
                await handleReviewCreate(databases, eventData);
                break;
            default:
                console.log(`Event from unhandled collection: ${collectionId}`);
                break;
        }
        res.json({ success: true, message: "Event handled." });
    } catch (error) {
        console.error(error);
        res.json({ success: false, message: error.message }, 500);
    }
};