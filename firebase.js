// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDl4gtfE9eJpg0LB0KyqXqupzaCgWuMa9A",
  authDomain: "campus2corparate-ai.firebaseapp.com",
  projectId: "campus2corparate-ai",
  storageBucket: "campus2corparate-ai.firebasestorage.app",
  messagingSenderId: "440144603855",
  appId: "1:440144603855:web:ed0e5b2a285e956bd965ba",
  measurementId: "G-Y5KPCTZYCW"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const auth = getAuth(app);
