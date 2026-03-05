// =============================================
// Firebase Configuration
// =============================================
// 🔧 IMPORTANT: Replace the values below with YOUR Firebase project config.
// Go to: Firebase Console → Project Settings → General → Your apps → Web app
// Copy the firebaseConfig object and paste it here.

const firebaseConfig = {
    apiKey: "AIzaSyCYBHRs34A43lKYBNcBM5xNqG5NIEqesNs",
    authDomain: "bihar-115ea.firebaseapp.com",
    projectId: "bihar-115ea",
    storageBucket: "bihar-115ea.firebasestorage.app",
    messagingSenderId: "4652229620",
    appId: "1:4652229620:web:c739bcb3d6d5aef27b0fa1",
    measurementId: "G-H4XHC3DZGF"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// Admin credentials (change these!)
const ADMIN_USERNAME = "admin";
const ADMIN_PASSWORD = "cutm@2026";
