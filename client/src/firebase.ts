// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
console.log(import.meta.env.VITE_FIREBASE_API_KEY);
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "love-matters-f5d49.firebaseapp.com",
  projectId: "love-matters-f5d49",
  storageBucket: "love-matters-f5d49.appspot.com",
  messagingSenderId: "474144001861",
  appId: "1:474144001861:web:de8d0592906e103b22b82c",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
