# 💕 Friendship & Proposal Website — Complete Setup Guide

## Quick Overview

Your website is fully built in `proposal-site/`. It works **right now** with default content — you just need Firebase credentials to enable real-time CMS and response tracking.

---

## Step 1: Firebase Project Setup

### 1.1 Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** → Enter name (e.g., `friendship-proposal`)
3. Disable Google Analytics (optional) → Click **"Create project"**

### 1.2 Create Web App
1. In your project, click **"</>"** (Web) icon
2. Register app name (e.g., `proposal-website`)
3. Copy the `firebaseConfig` object — you'll need these values

### 1.3 Enable Firestore Database
1. Left sidebar → **"Firestore Database"**
2. Click **"Create database"**
3. Select **"Start in test mode"** → Choose region → **"Done"**

### 1.4 Enable Firebase Storage
1. Left sidebar → **"Storage"**
2. Click **"Get started"** → **"Start in test mode"** → Choose region → **"Done"**

### 1.5 Enable Firebase Authentication
1. Left sidebar → **"Authentication"** → **"Get started"**
2. **"Sign-in method"** tab → Enable **"Email/Password"**
3. **"Users"** tab → **"Add user"** → your admin email + password → **"Add user"**

---

## Step 2: Configure Environment Variables

Open `proposal-site/.env.local` and replace the placeholder values:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...your_key...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123
```

---

## Step 3: Firebase Security Rules

### Firestore Rules
In Firebase Console → Firestore → **Rules** tab:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /responses/{doc} {
      allow read, write: if true;
    }
    match /site/settings {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

### Storage Rules
In Firebase Console → Storage → **Rules** tab:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /photos/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## Step 4: Configure Background Music

**Via Admin Panel (recommended):**
1. Go to `/admin` → Click **"Music"** tab
2. Paste YouTube embed URL in format:
   `https://www.youtube.com/embed/VIDEO_ID?autoplay=1&loop=1&playlist=VIDEO_ID`

**Example URLs:**
- Tum Hi Ho (Arijit): `https://www.youtube.com/embed/Umqb9KENgmk?autoplay=1&loop=1&playlist=Umqb9KENgmk`
- Romantic piano: `https://www.youtube.com/embed/450p7goxZqg?autoplay=1&loop=1&playlist=450p7goxZqg`

---

## Step 5: Add Your Photos

**Via Admin Panel:**
1. Go to `/admin` → **"Media"** tab
2. Click **"Upload Photo"** for each of the 3 polaroid slots
3. Edit the captions to match your memories

---

## Step 6: Customize Content

Go to `/admin` → **"Content"** tab to edit:
- Hero title & subtitle
- All 3 shayaris/quotes
- Proposal question
- Yes/No response messages

---

## Step 7: Deploy to Vercel

### Push to GitHub first:
```bash
cd proposal-site
git init && git add . && git commit -m "Initial"
git remote add origin https://github.com/YOUR_USERNAME/REPO.git
git push -u origin main
```

### Deploy on Vercel:
1. [vercel.com](https://vercel.com) → New Project → Import your GitHub repo
2. Set **"Root Directory"** to `proposal-site`
3. Add all 6 Firebase environment variables
4. Click **"Deploy"** 🚀

---

## Running Locally

```bash
cd proposal-site
npm run dev
# Main: http://localhost:3000
# Admin: http://localhost:3000/admin
```

---

## Feature Summary

| Feature | Status |
|---------|--------|
| 💕 Entry splash screen | ✅ |
| 🌧️ Heart rain animation | ✅ |
| ✨ Click/touch sparkle effects | ✅ |
| 🎵 Background music (YouTube + Audio) | ✅ |
| 🏠 Hero banner with floating emojis | ✅ |
| 📖 3 shayari/quote cards (scroll-reveal) | ✅ |
| 📸 3 polaroid photo slots | ✅ |
| 💍 Interactive Yes/No/BFF proposal flow | ✅ |
| 🎉 Canvas confetti on YES | ✅ |
| 😅 NO button dodges cursor | ✅ |
| 💌 Message box saved to Firebase | ✅ |
| 🔒 Admin login (Firebase Auth) | ✅ |
| 📊 Response tracker dashboard | ✅ |
| ✏️ Content editor (all text) | ✅ |
| 🖼️ Photo uploader (Firebase Storage) | ✅ |
| 🎶 Music manager (change YouTube URL) | ✅ |
| 🔧 Feature toggles (animations on/off) | ✅ |
| 📱 Mobile responsive | ✅ |

## Admin Panel Tabs

| Tab | What You Can Do |
|-----|-----------------|
| **Dashboard** | See responses, download JSON export |
| **Content** | Edit all text, shayaris, messages |
| **Media** | Upload polaroid photos to Firebase |
| **Music** | Change YouTube URL, toggle music |
| **Settings** | Toggle animations, preview site |
