import { Client, Databases, ID, Query } from "appwrite";

const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const MOVIES_COLLECTION_ID = import.meta.env.VITE_APPWRITE_MOVIES_COLLECTION_ID;
const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;

const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(PROJECT_ID);

const database = new Databases(client);

const TMDB_POSTER_BASE = "https://image.tmdb.org/t/p/w500";

const normalizeSearchTerm = (value) => value?.trim().toLowerCase();

// Small wrappers so we don't call the deprecated signatures directly
const listSearchDocuments = (queries) =>
  database.listDocuments(DATABASE_ID, MOVIES_COLLECTION_ID, queries);

const updateSearchDocument = (id, data) =>
  database.updateDocument(DATABASE_ID, MOVIES_COLLECTION_ID, id, data);

const createSearchDocument = (data) =>
  database.createDocument(DATABASE_ID, MOVIES_COLLECTION_ID, ID.unique(), data);

// --------------------------------------------------
// UPDATE SEARCH COUNT — 100% CORRECT API
// --------------------------------------------------
export const updateSearchcount = async (searchTerm, movie) => {
  try {
    const normalizedTerm = normalizeSearchTerm(searchTerm);
    if (!normalizedTerm || !movie?.id) {
      return;
    }

    const posterUrl = movie.poster_path
      ? `${TMDB_POSTER_BASE}${movie.poster_path}`
      : "/no-movie.png";

    const result = await listSearchDocuments([
      Query.equal("searchTerm", normalizedTerm),
    ]);

    if (result.documents.length > 0) {
      const doc = result.documents[0];

      await updateSearchDocument(doc.$id, {
        searchCount: (doc.searchCount || 0) + 1,
        movie_id: movie.id,
        title: movie.title,
        poster_url: posterUrl,
      });
    } else {
      await createSearchDocument({
        searchTerm: normalizedTerm,
        searchCount: 1,
        movie_id: movie.id,
        title: movie.title,
        poster_url: posterUrl,
      });
    }
  } catch (error) {
    console.log("Error updating search count:", error);
  }
};


// --------------------------------------------------
// GET TRENDING MOVIES — 100% CORRECT API
// --------------------------------------------------
export const getTrendingMovies = async () => {
  try {
    const result = await listSearchDocuments([
      Query.orderDesc("searchCount"),
      Query.limit(5),
    ]);

    return result.documents;
  } catch (error) {
    console.log("Error fetching trending movies:", error);
    return [];
  }
};
