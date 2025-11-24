import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCPN3CRwyw9VTrdLjwUfuOY4Yb4JuFWAHs",
  authDomain: "medireach-82f8b.firebaseapp.com",
  projectId: "medireach-82f8b",
  storageBucket: "medireach-82f8b.firebasestorage.app",
  messagingSenderId: "776814342397",
  appId: "1:776814342397:web:3b40a825ddc479b5138e94",
  measurementId: "G-G1QSVJYJ41"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);


