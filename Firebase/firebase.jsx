import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBves6fqYopj8ZDy6ZzOAfcUbb6u_XhJI4",
  authDomain: "from-data-4f16d.firebaseapp.com",
  projectId: "from-data-4f16d",
  storageBucket: "from-data-4f16d.firebasestorage.app",
  messagingSenderId: "836753137813",
  appId: "1:836753137813:web:9ee53939c1f5e177067b9c",
  measurementId: "G-TWE61NPXRG",
  databaseURL: "https://from-data-4f16d-default-rtdb.firebaseio.com/",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const auth = getAuth(app);
