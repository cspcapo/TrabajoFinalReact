// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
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
