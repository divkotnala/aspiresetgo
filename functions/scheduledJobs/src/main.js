const { Client, Databases, ID, Query } = require('node-appwrite');

/**
 * JOB #1: Evaluates all tutors for new badges and tier promotions.
 */
async function evaluateTutorMetrics(databases, log) {
    log("Starting Job: evaluateTutorMetrics...");
    
    const databaseId = process.env.APPWRITE_DATABASE_ID;
    const tutorDetailsCollectionId = process.env.TUTOR_DETAILS_COLLECTION_ID;
    const tutorBadgesCollectionId = process.env.TUTOR_BADGES_COLLECTION_ID;

    // --- Define the rules for badges and tiers ---
    const BADGE_RULES = {
        RISING_STAR: (tutor) => tutor.classesTaught > 10 && tutor.averageRating > 4.5,
        TOP_RATED: (tutor) => tutor.averageRating > 4.8 && tutor.reviewCount > 20,
        CLASSES_100_PLUS: (tutor) => tutor.classesTaught > 100,
    };
    const TIER_RULES = {
        Platinum: (tutor) => tutor.classesTaught > 500 && tutor.averageRating > 4.9,
        Gold: (tutor) => tutor.classesTaught > 100 && tutor.averageRating > 4.8,
    };
    const TIER_HIERARCHY = ['Bronze', 'Silver', 'Gold', 'Platinum'];

    // 1. Fetch ALL tutors and existing badges concurrently
    const [tutors, existingBadges] = await Promise.all([
        databases.listDocuments(databaseId, tutorDetailsCollectionId, [Query.limit(5000)]),
        databases.listDocuments(databaseId, tutorBadgesCollectionId, [Query.limit(5000)])
    ]);
    
    const awardedBadges = new Set(existingBadges.documents.map(b => `${b.tutorId}-${b.badgeId}`));

    // 2. Loop through each tutor to evaluate them
    for (const tutor of tutors.documents) {
        // Evaluate for new badges
        for (const badgeId in BADGE_RULES) {
            const hasBadge = awardedBadges.has(`${tutor.$id}-${badgeId}`);
            if (!hasBadge && BADGE_RULES[badgeId](tutor)) {
                log(`Awarding badge ${badgeId} to tutor ${tutor.$id}`);
                await databases.createDocument(databaseId, tutorBadgesCollectionId, ID.unique(), {
                    tutorId: tutor.$id, badgeId: badgeId, awardedAt: new Date().toISOString(),
                });
            }
        }
        
        // Evaluate for tier promotion
        let newTier = tutor.tier;
        for (const tierName of ['Platinum', 'Gold']) {
            if (TIER_RULES[tierName](tutor) && TIER_HIERARCHY.indexOf(tierName) > TIER_HIERARCHY.indexOf(tutor.tier)) {
                newTier = tierName;
                break;
            }
        }
        
        if (newTier !== tutor.tier) {
            log(`Promoting tutor ${tutor.$id} from ${tutor.tier} to tier ${newTier}`);
            await databases.updateDocument(databaseId, tutorDetailsCollectionId, tutor.$id, { tier: newTier });
        }
    }
    log(`Job evaluateTutorMetrics completed for ${tutors.documents.length} tutors.`);
}


/**
 * Main "Router" Function. Reads the 'task' from the schedule's payload
 * and runs the corresponding job.
 */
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
        const { task } = JSON.parse(req.payload || '{}');

        switch (task) {
            case 'evaluateTutorMetrics':
                await evaluateTutorMetrics(databases, console.log);
                break;
            
            // You can add more scheduled jobs here in the future
            // case 'closeStaleRequests':
            //   await closeStaleRequests(databases, console.log);
            //   break;

            default:
                console.warn(`Unknown task provided: ${task}`);
                break;
        }

        res.json({ success: true, message: `Task '${task || 'none'}' handled.` });

    } catch (e) {
        console.error(e);
        res.json({ success: false, message: e.message }, 500);
    }
};