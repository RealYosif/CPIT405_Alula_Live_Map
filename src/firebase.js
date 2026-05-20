import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAJq9sMfr6_MHi-xcmqzm9ZIlFxoEw3AcM",
  authDomain: "al-ula-c5b2f.firebaseapp.com",
  projectId: "al-ula-c5b2f",
  storageBucket: "al-ula-c5b2f.firebasestorage.app",
  messagingSenderId: "491954495176",
  appId: "1:491954495176:web:d2560a8562444777364ffd",
  measurementId: "G-R754PZXRR9"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export default app;
