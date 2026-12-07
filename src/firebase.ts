import { getFirestore } from "firebase/firestore";
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyBn2cCgW4IrFDKDz5gMikmAoEwLP0eDhEM",
  authDomain: "customdrinkmaker-409a6.firebaseapp.com",
  projectId: "customdrinkmaker-409a6",
  storageBucket: "customdrinkmaker-409a6.firebasestorage.app",
  messagingSenderId: "807031477019",
  appId: "1:807031477019:web:26477d7d3c84cc0090f9be",
  measurementId: "G-HYTFHMFYY5"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export default db;