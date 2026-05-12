# Firebase Authentication Setup Instructions

## Problem
The error "Firebase: Error (auth/configuration-not-found)" occurs because Firebase Authentication is not enabled in your Firebase project.

## Solution

### Step 1: Enable Firebase Authentication
1. Go to Firebase Console: https://console.firebase.google.com/
2. Select your project: "campus2corparate-ai"
3. In the left sidebar, go to **Build** → **Authentication**
4. Click **"Get started"** button
5. Enable **Email/Password** sign-in method:
   - Select "Email/Password" from the list
   - Click **Enable**
   - Click **Save**
6. Enable **Google** sign-in method (optional but recommended):
   - Select "Google" from the list
   - Click **Enable**
   - Add your project domain to authorized domains:
     - `localhost`
     - `127.0.0.1`
   - Click **Save**

### Step 2: Add Authorized Domains
1. In Authentication settings, go to **Settings** → **Authorized domains**
2. Add these domains if not already present:
   - `localhost`
   - `127.0.0.1`
   - Your production domain when deployed

### Step 3: Restart the Development Server
After enabling Authentication, restart your development server:
```bash
npm run dev
```

## Verification
Once Authentication is enabled, the signup and login forms should work properly without the "configuration-not-found" error.

## Current Firebase Configuration
Your Firebase project is already configured with:
- Project ID: campus2corparate-ai
- Web App ID: 1:440144603855:web:ed0e5b2a285e956bd965ba
- Environment variables are properly set in .env.local

The only missing piece is enabling Authentication in the Firebase Console.
