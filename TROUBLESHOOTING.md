# Troubleshooting Trending Movies

## Quick Debugging Steps

### 1. Check Browser Console
Open your browser's developer console (F12) and look for:
- ✅ "Trending movies loaded: []" - Appwrite is working but no data yet
- ⚠️ "Appwrite not configured" - Missing environment variables
- ❌ "Error fetching trending movies" - Appwrite connection issue

### 2. Verify Environment Variables
Create a `.env` file in the `movies` directory with:
```env
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_MOVIES_COLLECTION_ID=your_collection_id
VITE_TMDB_API_KEY=your_tmdb_key
```

**Important:** After creating/updating `.env`, restart your dev server!

### 3. Test Appwrite Connection
1. Search for a movie
2. Check console for "Error updating search count" messages
3. If you see errors, verify:
   - Project ID is correct
   - Database ID is correct
   - Collection ID is correct
   - Collection permissions allow create/read/update

### 4. Verify Collection Structure
Your Appwrite collection must have these attributes:
- `searchTerm` (String, 255 chars)
- `searchCount` (Integer)
- `movie_id` (Integer)
- `title` (String, 255 chars)
- `poster_url` (String, 500 chars)

### 5. Check Collection Permissions
In Appwrite Console → Your Collection → Settings → Permissions:
- ✅ Read: `any` (or specific roles)
- ✅ Create: `any` (or specific roles)
- ✅ Update: `any` (or specific roles)

### 6. Common Issues

**Issue: "Trending Movies" section shows "No trending movies yet"**
- **Solution:** Search for at least one movie first. The section will populate after searches.

**Issue: Console shows "Appwrite not configured"**
- **Solution:** Create `.env` file with all required variables and restart dev server.

**Issue: Console shows "Error fetching trending movies"**
- **Solution:** 
  1. Check that all IDs in `.env` are correct
  2. Verify collection permissions
  3. Check that collection attributes match the code

**Issue: Movies searched but not appearing in trending**
- **Solution:**
  1. Check console for "Error updating search count"
  2. Verify collection permissions allow create/update
  3. Check that the search actually created/updated a document in Appwrite

### 7. Manual Test
1. Open browser console
2. Search for a movie (e.g., "batman")
3. Check console logs:
   - Should see "Fetched trending movies from Appwrite: X"
   - Should see the trending movies array
4. The "Trending Movies" section should update automatically

### 8. Still Not Working?
1. Check Appwrite Console → Databases → Your Collection → Documents
2. Verify documents are being created when you search
3. Check that `searchCount` is being incremented
4. Verify the documents have all required fields

