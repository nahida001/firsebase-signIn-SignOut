// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2P4-7Z3Kbp9SdF73SrTbO44qXEhw7o4E",
  authDomain: "simple-firebase-7e73e.firebaseapp.com",
  projectId: "simple-firebase-7e73e",
  storageBucket: "simple-firebase-7e73e.firebasestorage.app",
  messagingSenderId: "157635146186",
  appId: "1:157635146186:web:8fa509b6ab13be46351f33"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);