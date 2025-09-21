# Firebase Setup Instructions

## 1. Install Firebase Package

Run this command in your frontend directory:

```bash
npm install firebase
```

## 2. Firebase Configuration

The Firebase configuration has been set up with your API keys in:
- `frontend/src/firebase/config.ts`

## 3. Firestore Database Setup

### Enable Firestore Database:
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: `pantry-pal-f56a2`
3. Go to **Firestore Database** in the left sidebar
4. Click **Create database**
5. Choose **Start in test mode** (for development)
6. Select a location for your database

### Set up Security Rules:

**For Development/Testing (Quick Fix):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all documents (DEVELOPMENT ONLY)
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

**For Production (Recommended):**
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read/write access to all documents for authenticated users (including anonymous)
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
  }
}
```

## 4. Features Implemented

✅ **Firebase Configuration**: Connected to your Firebase project
✅ **Firestore Integration**: Full CRUD operations for pantry items
✅ **Custom Hook**: `usePantryItems` for state management
✅ **Service Functions**: Add, update, delete, search pantry items
✅ **User Authentication**: Items are tied to Auth0 user IDs
✅ **Real-time Updates**: Items sync with Firestore database
✅ **Delete Functionality**: Items can be deleted with confirmation
✅ **Simplified Units**: Count, Ounces, Grams
✅ **No Expiry Dates**: Simplified item management

## 5. Usage

The app now automatically:
- Saves pantry items to Firestore
- Loads items when user logs in
- Associates items with the authenticated user
- Provides loading and error states
- Allows item deletion with confirmation

## 6. Next Steps

You can now:
- Add items through the modal form
- Items will be saved to Firestore
- Data persists between sessions
- Delete items with the trash button
- Ready for additional features like sharing, recipes, etc.