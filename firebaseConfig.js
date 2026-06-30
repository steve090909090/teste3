import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBVOJv6uUGQ9RXBbExBoNfGVuQuEoeDSzQ",
  authDomain: "tilhadev.firebaseapp.com",
  projectId: "tilhadev",
  storageBucket: "tilhadev.firebasestorage.app",
  messagingSenderId: "870987231561",
  appId: "1:870987231561:web:c1de9408247f77c827ea98",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);