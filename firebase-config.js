// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAhdNcfmDWwC7i9NfdgZt11UwFQ9L8C0xo",
  authDomain: "pukpui-49c9c.firebaseapp.com",
  databaseURL: "https://pukpui-49c9c-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "pukpui-49c9c",
  storageBucket: "pukpui-49c9c.firebasestorage.app",
  messagingSenderId: "347712332870",
  appId: "1:347712332870:web:a992f91eacf185d5bfd647",
  measurementId: "G-2ZDEQVT25Z"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
