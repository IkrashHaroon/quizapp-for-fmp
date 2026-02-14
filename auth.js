// auth.js
import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-auth.js";

import {
  doc,
  setDoc
} from "https://www.gstatic.com/firebasejs/12.9.0/firebase-firestore.js";


// SIGNUP
const signupForm = document.getElementById("signupForm");

if (signupForm) {
  signupForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("signupName").value;
    const email = document.getElementById("signupEmail").value;
    const password = document.getElementById("signupPassword").value;

    try {
      const userCred = await createUserWithEmailAndPassword(auth, email, password);

      // save user in firestore
      await setDoc(doc(db, "users", userCred.user.uid), {
        name: name,
        email: email,
        createdAt: new Date()
      });

      alert("Signup Successful!");
      window.location.href = "login.html";
    }
    catch (error) {
      alert(error.message);
    }
  });
}


// LOGIN
const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("Login Successful!");
      window.location.href = "index.html";
    }
    catch (error) {
      alert(error.message);
    }
  });
}


// LOGOUT FUNCTION (Global)
window.logoutUser = async function () {
  await signOut(auth);
  window.location.href = "login.html";
};


// PROTECT QUIZ PAGE
onAuthStateChanged(auth, (user) => {
  if (window.location.pathname.includes("index.html")) {
    if (!user) {
      window.location.href = "login.html";
    }
  }
});
