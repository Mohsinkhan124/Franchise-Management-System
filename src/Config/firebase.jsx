// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBaCqv_xcUpi_V34t-k6SIbuZkTXcFPktE",
  authDomain: "franchise-management-sys.firebaseapp.com",
  databaseURL: "https://franchise-management-sys-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "franchise-management-sys",
  storageBucket: "franchise-management-sys.firebasestorage.app",
  messagingSenderId: "752892820997",
  appId: "1:752892820997:web:e9001901c8e62c6070a66c"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getDatabase(app); // ✅ Initialize database

export { auth, db }; 
export default auth;