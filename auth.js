// auth.js
import { auth } from "./firebase.js";
import { signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

// 🔐 Login function
export async function login(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

// Global helper for login.html button
window.login = async function () {
  const emailEl = document.getElementById("email");
  const passwordEl = document.getElementById("password");

  if (!emailEl || !passwordEl) {
    return alert("Login form not found");
  }

  const email = emailEl.value.trim();
  const password = passwordEl.value;

  if (!email || !password) {
    return alert("Please provide email and password");
  }

  try {
    await login(email, password);
    window.location.href = "admin.html";
  } catch (err) {
    console.error(err);
    alert("Login failed. Please verify your credentials.");
  }
};

// 🔄 Protect page (redirect to login if not logged in)
export function protectPage() {
  onAuthStateChanged(auth, user => {
    if (!user) window.location.href = "login.html";
  });
}

// 🔓 Logout
export async function logout() {
  await signOut(auth);
  window.location.href = "login.html";
}