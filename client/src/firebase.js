// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCumZmxsW6qc8XkIIeHUlRTqStGhZe5UaI",
  authDomain: "dressshop-c1bb5.firebaseapp.com",
  projectId: "dressshop-c1bb5",
  storageBucket: "dressshop-c1bb5.firebasestorage.app",
  messagingSenderId: "277304214646",
  appId: "1:277304214646:web:e4d2efa0d03fa949ac4b57",
  measurementId: "G-W2TB221YLD"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export { app, analytics };
