// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyB7bV716x0v02drsUOwpFXP9js9HSw2hdU",
  authDomain: "react-firebase-auth-63d5e.firebaseapp.com",
  projectId: "react-firebase-auth-63d5e",
  storageBucket: "react-firebase-auth-63d5e.firebasestorage.app",
  messagingSenderId: "168799032795",
  appId: "1:168799032795:web:09d4c0b90e21c2666bc3fe"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);