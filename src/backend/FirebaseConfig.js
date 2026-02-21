// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getAuth} from "firebase/auth";
import {getFirestore}  from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAhv-9TQCEhikZ1fd7PXprUcwZeAA36zmQ",
  authDomain: "innovators-hub-music-e2789.firebaseapp.com",
  projectId: "innovators-hub-music-e2789",
  storageBucket: "innovators-hub-music-e2789.firebasestorage.app",
  messagingSenderId: "943697768511",
  appId: "1:943697768511:web:051fda108cdf2e9e0c888a"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);
export const __AUTH=getAuth(firebaseApp)
export const __DB=getFirestore(firebaseApp)
