// TODO: Add SDKs for Firebase products that you want to use
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyA4Q37laCY2PgH4I4O34IfbmYuGijau-qQ",
  authDomain: "pantry-inventory-tracker-5ffa3.firebaseapp.com",
  projectId: "pantry-inventory-tracker-5ffa3",
  storageBucket: "pantry-inventory-tracker-5ffa3.firebasestorage.app",
  messagingSenderId: "286273492018",
  appId: "1:286273492018:web:16e619aa27f0385d3c582b",
  measurementId: "G-RXXM9JNQ5E",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

export { app, db, auth };
