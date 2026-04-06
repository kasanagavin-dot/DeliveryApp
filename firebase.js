// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

// 🔑 Your Firebase config
const firebaseConfig = {
    apiKey: "AIzaSyAh_8VV2vedxZzBEZIgyXBKDs5n9BG-_Wo",
    authDomain: "deliveryapp-b8e50.firebaseapp.com",
    projectId: "deliveryapp-b8e50",
    storageBucket: "deliveryapp-b8e50.firebasestorage.app",
    messagingSenderId: "1022260285042",
    appId: "1:1022260285042:web:cc893a8a3f6edd8d7b3ceb"
  };

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export db and auth
export const db = getFirestore(app);
export const auth = getAuth(app);