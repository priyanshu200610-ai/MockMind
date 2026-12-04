import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "interview-4d493.firebaseapp.com",
  projectId: "interview-4d493",
  storageBucket: "interview-4d493.firebasestorage.app",
  messagingSenderId: "511956682186",
  appId: "1:511956682186:web:1c8254e66fd55c0b67bb33",
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider();

export { auth, provider };