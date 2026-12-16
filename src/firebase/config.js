import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBeJ6cdFFH35LcHzhBeVF7zsLmU9WHzvtE",
  authDomain: "gestion-des-taches-8cca5.firebaseapp.com",
  projectId: "gestion-des-taches-8cca5",
  storageBucket: "gestion-des-taches-8cca5.firebasestorage.app",
  messagingSenderId: "469677302799",
  appId: "1:469677302799:web:ed47d76c8817f117eb2f7a",
  measurementId: "G-J9TK1H9PGK"
};

let app, auth, db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn("Firebase config not fully provided. App will run in mock mode.", error);
}

export { auth, db };

