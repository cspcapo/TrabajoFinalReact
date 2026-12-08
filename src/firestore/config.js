// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDJkkssyavwqaNt4Wc2R8PYfSzehR-kIlY",
  authDomain: "tiendagreennet.firebaseapp.com",
  projectId: "tiendagreennet",
  storageBucket: "tiendagreennet.firebasestorage.app",
  messagingSenderId: "153796411145",
  appId: "1:153796411145:web:e4cd89d6b21e4051371dd8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);