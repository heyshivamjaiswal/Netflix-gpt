import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBoF2zXEmV5YLRapPHfsgVorAD4SS049-w",
  authDomain: "netflixgpt-31823.firebaseapp.com",
  projectId: "netflixgpt-31823",
  storageBucket: "netflixgpt-31823.firebasestorage.app",
  messagingSenderId: "54864538182",
  appId: "1:54864538182:web:97d5695aa1432e56043847",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export default app;
