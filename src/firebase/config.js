import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyCcdr9bYswYgYkGSsKsD5rdEy6iOvjVuBI",
  authDomain: "reseau-social-57b42.firebaseapp.com",
  projectId: "reseau-social-57b42",
  storageBucket: "reseau-social-57b42.firebasestorage.app",
  messagingSenderId: "663261514328",
  appId: "1:663261514328:web:0fcd2d0680f224ea1e582d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
