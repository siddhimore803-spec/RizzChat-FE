// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCw-n90TCUtT284NpUz18zwGvXfAFkzo1A",
  authDomain: "auth-13-04-2007-f3495.firebaseapp.com",
  projectId: "auth-13-04-2007-f3495",
  storageBucket: "auth-13-04-2007-f3495.firebasestorage.app",
  messagingSenderId: "122328440766",
  appId: "1:122328440766:web:91a94dee543d630e24e3ef",
  measurementId: "G-CBZ6PRT5PX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;