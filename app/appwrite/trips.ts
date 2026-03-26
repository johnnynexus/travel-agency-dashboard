import {appwriteConfig, database} from "~/appwrite/client";
import {Query} from "appwrite";

export const getAllTrips = async (limit: number, offset: number) => {
    const allTrips = await database.listDocuments({
        databaseId: appwriteConfig.databaseId,
        collectionId: appwriteConfig.tripCollectionId,
        queries: [Query.limit(limit), Query.offset(offset), Query.orderDesc('$createdAt')],
    })

    if(allTrips.total === 0) {
        console.error('No trips found');
        return { allTrips: [], total: 0 }
    }

    return {
        allTrips: allTrips.documents,
        total: allTrips.total,
    }
}

export const getTripById = async (tripId: string) => {
    const trip = await database.getDocument({
        databaseId: appwriteConfig.databaseId,
        collectionId: appwriteConfig.tripCollectionId,
        documentId: tripId,
    });

    if(!trip.$id) {
        console.log('Trip not found')
        return null;
    }

    return trip;
}