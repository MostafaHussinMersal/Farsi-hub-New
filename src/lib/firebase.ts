import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  "projectId": "farsi-hub-zhzx5",
  "appId": "1:30466018978:web:21b269fc19badca82411fb",
  "storageBucket": "farsi-hub-zhzx5.firebasestorage.app",
  "apiKey": "AIzaSyBk-RlpKFnJu9I6p4TZ8xhRMlCyH2pNpKM",
  "authDomain": "farsi-hub-zhzx5.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "30466018978"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);


export { app, auth, db, storage };
