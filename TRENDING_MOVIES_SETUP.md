# Trending Movies Setup Guide

## Overview
The trending movies feature tracks search queries and displays the top 5 most searched movies from your Appwrite database.

## Prerequisites
1. ✅ Appwrite package is installed (`npm install appwrite`)
2. Appwrite account and project set up
3. Environment variables configured

## Step 1: Set Up Appwrite

1. **Create an Appwrite Account**
   - Go to [https://cloud.appwrite.io](https://cloud.appwrite.io)
   - Sign up or log in

2. **Create a New Project**
   - Click "Create Project"
   - Give it a name (e.g., "Movies App")
   - Copy the **Project ID**

3. **Create a Database**
   - Go to "Databases" in the sidebar
   - Click "Create Database"
   - Give it a name (e.g., "movies_db")
   - Copy the **Database ID**

4. **Create a Collection**
   - Inside your database, click "Create Collection"
   - Name it (e.g., "searches")
   - Copy the **Collection ID**

5. **Define Collection Attributes**
   Add these attributes to your collection:
   
   | Attribute Name | Type | Size | Required |
   |---------------|------|------|----------|
   | `searchTerm` | String | 255 | Yes |
   | `searchCount` | Integer | - | Yes |
   | `movie_id` | Integer | - | Yes |
   | `title` | String | 255 | Yes |
   | `poster_url` | String | 500 | Yes |

6. **Set Collection Permissions**
   - Go to "Settings" → "Permissions"
   - Add permission: `read` for `any` (to allow reading trending movies)
   - Add permission: `create` and `update` for `any` (to allow tracking searches)
   - Or use API keys for more secure access

## Step 2: Configure Environment Variables

Create a `.env` file in the `movies` directory:

```env
# Appwrite Configuration
VITE_APPWRITE_PROJECT_ID=your_project_id_here
VITE_APPWRITE_DATABASE_ID=your_database_id_here
VITE_APPWRITE_MOVIES_COLLECTION_ID=your_collection_id_here

# TMDB API Key (required for movie searches)
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

**Get TMDB API Key:**
1. Go to [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. Create an account if needed
3. Request an API key
4. Copy the API key to your `.env` file

## Step 3: Test the Feature

1. **Start the development server:**
   ```bash
   npm run dev
   ```

2. **Test the trending movies:**
   - Search for a few different movies
   - Each search will be tracked in Appwrite
   - The "Trending Movies" section will appear after you've searched for movies
   - The top 5 most searched movies will be displayed

## How It Works

1. **Search Tracking:**
   - When you search for a movie, `updateSearchcount()` is called
   - If the search term exists in the database, its `searchCount` is incremented
   - If it's a new search, a new document is created with `searchCount: 1`

2. **Trending Display:**
   - `getTrendingMovies()` fetches documents ordered by `searchCount` (descending)
   - Returns the top 5 most searched movies
   - Displays them in the "Trending Movies" section

## Troubleshooting

### Trending Movies Not Showing
- Check browser console for errors
- Verify environment variables are set correctly
- Ensure Appwrite collection permissions allow read access
- Make sure you've searched for at least one movie

### "Error fetching trending movies" in Console
- Check that all Appwrite environment variables are set
- Verify the collection ID matches your Appwrite collection
- Check that the collection attributes are correctly defined

### Movies Not Being Tracked
- Check browser console for errors
- Verify Appwrite collection permissions allow create/update
- Ensure the collection attributes match the code (searchTerm, searchCount, movie_id, title, poster_url)

## Code Structure

- **`appwrite.js`**: Contains Appwrite client setup and functions
  - `updateSearchcount()`: Tracks search queries
  - `getTrendingMovies()`: Fetches top 5 trending movies

- **`App.jsx`**: Main component that calls trending movies on load

- **`MovieCard.jsx`**: Displays movie information (handles both TMDB and Appwrite formats)

