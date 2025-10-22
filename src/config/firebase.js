// src/config/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

// Configuración de Firebase
const firebaseConfig = {
    apiKey: "AIzaSyBAAd2I8liZy_vlfWQbdEr5h6B4dl8vqqU",
    authDomain: "coffee-ios-d5509.firebaseapp.com",
    projectId: "coffee-ios-d5509",
    storageBucket: "coffee-ios-d5509.firebasestorage.app",
    messagingSenderId: "562664599839",
    appId: "1:562664599839:web:1f8c0addaf91948902802a",
    measurementId: "G-PNMZW1LPL8"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Servicios de Firebase
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
