const { Client, Databases } = require('node-appwrite');

// --- Logic for "applyForTuition" ---
async function applyForTuitionLogic(databases, data, userId) {
    const { requestId } = data;
    if (!requestId || !userId) throw new Error("Request ID or Tutor ID is missing.");
    
    const request = await databases.getDocument(process.env.APPWRITE_DATABASE_ID, process.env.REQUESTS_COLLECTION_ID, requestId);
    const interestedTutors = request.interestedTutors || [];
    
    if (interestedTutors.includes(userId)) {
        return { success: true, message: 'You have already expressed interest.' };
    }

    const updatedTutors = [...interestedTutors, userId];
    await databases.updateDocument(process.env.APPWRITE_DATABASE_ID, process.env.REQUESTS_COLLECTION_ID, requestId, {
        interestedTutors: updatedTutors,
    });
    
    return { success: true, message: 'Your interest has been registered!' };
}

// --- Logic for "updateTutorStatus" ---
async function updateTutorStatusLogic(databases, data) {
    const { tutorId, newStatus } = data;
    if (!tutorId || !newStatus) throw new Error("Tutor ID and new status are required.");
    if (newStatus !== 'verified' && newStatus !== 'rejected') throw new Error("Invalid status provided.");
    
    await databases.updateDocument(process.env.APPWRITE_DATABASE_ID, process.env.TUTOR_DETAILS_COLLECTION_ID, tutorId, {
        status: newStatus,
    });

    return { success: true, message: `Tutor status successfully updated to ${newStatus}.` };
}

// --- Logic for "matchTutorsToRequest" ---
async function matchTutorsToRequestLogic(databases, data) {
    const { requestId, tutorIds } = data;
    if (!requestId || !Array.isArray(tutorIds)) throw new Error("Request ID and an array of Tutor IDs are required.");

    await databases.updateDocument(process.env.APPWRITE_DATABASE_ID, process.env.REQUESTS_COLLECTION_ID, requestId, {
        suggestedTutors: tutorIds,
        status: 'matched',
    });

    return { success: true, message: `Successfully matched ${tutorIds.length} tutor(s) to the request.` };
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
        const { task, data } = JSON.parse(req.payload || '{}');
        const userId = req.variables['APPWRITE_FUNCTION_USER_ID']; // ID of the user calling the function
        let result;

        switch (task) {
            case 'applyForTuition':
                result = await applyForTuitionLogic(databases, data, userId);
                break;
            case 'updateTutorStatus':
                result = await updateTutorStatusLogic(databases, data);
                break;
            case 'matchTutorsToRequest':
                result = await matchTutorsToRequestLogic(databases, data);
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