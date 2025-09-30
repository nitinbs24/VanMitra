// Import the functions you need from the SDKs you need
import { initializeApp, getApp, getApps } from "firebase/app";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  "projectId": "studio-3980870796-8ca50",
  "appId": "1:244339839919:web:4d9be64107e7ad672e955a",
  "apiKey": "AIzaSyCi4Pi_2Hx9we3Z5LcoOYSetx26MkeLoyo",
  "authDomain": "studio-3980870796-8ca50.firebaseapp.com",
  "storageBucket": "studio-3980870796-8ca50.appspot.com",
  "messagingSenderId": "244339839919",
};

// Initialize Firebase
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const storage = getStorage(app);

export { app, storage };
