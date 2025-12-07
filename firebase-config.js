// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAyXYvgmEqFgGsCG8k5C8JMEV7JBMs45O4",
  authDomain: "fir-2eb41.firebaseapp.com",
  databaseURL: "https://fir-2eb41-default-rtdb.firebaseio.com",
  projectId: "fir-2eb41",
  storageBucket: "fir-2eb41.firebasestorage.app",
  messagingSenderId: "311952505632",
  appId: "1:311952505632:web:af2f3aef8bad9cc10d3545",
  measurementId: "G-NG056H91NS"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };