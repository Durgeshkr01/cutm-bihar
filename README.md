# CUTM Bihar Outreach App

Student data collection web app with Firebase + Vercel.

## Project Structure

```
├── index.html         → Student registration form (mobile-friendly)
├── admin.html         → Admin dashboard (login protected)
├── style.css          → All styles
├── app.js             → Student form logic
├── admin.js           → Admin dashboard logic
├── firebase-config.js → Firebase configuration (⚠️ EDIT THIS)
├── vercel.json        → Vercel deployment config
```

---

## 🔧 Setup Steps

### Step 1: Firebase Project Banao

1. **[Firebase Console](https://console.firebase.google.com/)** pe jao
2. **"Add Project"** click karo → Project name do (e.g., `cutm-bihar`)
3. Google Analytics disable karo (optional) → **Create Project**

### Step 2: Firestore Database Enable Karo

1. Firebase Console mein → **Build → Firestore Database**
2. **"Create database"** click karo
3. **"Start in test mode"** select karo (baad mein secure karenge)
4. Location select karo → **Enable**

### Step 3: Web App Add Karo

1. Firebase Console → **Project Settings** (gear icon)
2. **"Add app"** → Web icon (`</>`) click karo
3. App nickname do: `CUTM Bihar Web`
4. **Register App**
5. `firebaseConfig` object copy karo

### Step 4: Config Update Karo

`firebase-config.js` file kholke apna config paste karo:

```javascript
const firebaseConfig = {
    apiKey: "AIzaSy...",
    authDomain: "cutm-bihar.firebaseapp.com",
    projectId: "cutm-bihar",
    storageBucket: "cutm-bihar.appspot.com",
    messagingSenderId: "123456789",
    appId: "1:123456789:web:abc123"
};
```

### Step 5: WhatsApp Link Update Karo

`index.html` mein `YOUR_GROUP_LINK` replace karo apne WhatsApp group ke link se.

---

## 🚀 Vercel Pe Deploy Karo

### Method 1: Vercel CLI (Terminal se)

```bash
npm i -g vercel
cd "bihar admission"
vercel
```

### Method 2: GitHub + Vercel (Recommended)

1. Code ko GitHub pe push karo
2. [vercel.com](https://vercel.com) pe jao → **"Add New Project"**
3. GitHub repo select karo
4. **Deploy** click karo
5. Done! URL mil jayega

---

## 📱 App URLs

- **Student Form:** `https://your-app.vercel.app/`
- **Admin Dashboard:** `https://your-app.vercel.app/admin`

## 🔑 Admin Login

- **Username:** `admin`
- **Password:** `cutm@2026`

> ⚠️ Password change karne ke liye `firebase-config.js` edit karo

---

## 🔒 Firebase Security Rules (Production ke liye)

Firestore Rules mein ye paste karo:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /students/{studentId} {
      allow create: if true;
      allow read: if true;
      allow update, delete: if false;
    }
  }
}
```

---

## Features

✅ Mobile-friendly student registration form  
✅ Bihar ke 38 districts dropdown  
✅ Firebase Firestore database  
✅ Admin dashboard with stats  
✅ District wise & Course wise analytics  
✅ Excel download (one click)  
✅ WhatsApp group join link  
✅ Vercel pe free hosting  
