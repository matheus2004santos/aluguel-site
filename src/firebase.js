// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBuqAzfEBJ4PrggpIrFikJpyZAnRJQ7Ds0",
  authDomain: "site-aluguel-d52ca.firebaseapp.com",
  projectId: "site-aluguel-d52ca",
  storageBucket: "site-aluguel-d52ca.firebasestorage.app",
  messagingSenderId: "1092456756913",
  appId: "1:1092456756913:web:b2d0993d225a120a579490",
  measurementId: "G-Y44HZWYQHL"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);