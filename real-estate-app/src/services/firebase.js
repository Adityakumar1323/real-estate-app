// src/services/firebase.js
import { initializeApp } from "firebase/app";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from "firebase/auth";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCWi16-IK-VBfT1xk-4CXlXyTfLSS0mvmo",
  authDomain: "react-work-f93f6.firebaseapp.com",
  projectId: "react-work-f93f6",
  storageBucket: "react-work-f93f6.firebasestorage.app",
  messagingSenderId: "907478443356",
  appId: "1:907478443356:web:a3a97d0454fe2df9b04d99"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export auth service
export const auth = getAuth(app);