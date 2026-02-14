// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyD7UEh2Mx23Jl58nIYFEYTDXVhhqwsk3Yg",
  authDomain: "quiz-app-fmp-7b3c4.firebaseapp.com",
  projectId: "quiz-app-fmp-7b3c4",
  storageBucket: "quiz-app-fmp-7b3c4.firebasestorage.app",
  messagingSenderId: "246392935357",
  appId: "1:246392935357:web:fedb36db06a490e518f8d4"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
