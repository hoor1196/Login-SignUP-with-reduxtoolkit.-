import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Apna Firebase Config
const firebaseConfig = {
  apiKey: "AIzaSyAnVq0cUahXM2mwbmjczHmGeALjtGDAsXM",
  authDomain: "react-auth-eb0b8.firebaseapp.com",
  projectId: "react-auth-eb0b8",
  storageBucket: "react-auth-eb0b8.firebasestorage.app",
  messagingSenderId: "934724806715",
  appId: "1:934724806715:web:4c76c27570548cb477941e",
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);