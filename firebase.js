import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAY0fSk0tB5IeT0z12nX3DhWmqmYGEVYcM",
  authDomain: "notes-portal-a842b.firebaseapp.com",
  projectId: "notes-portal-a842b",
  storageBucket: "notes-portal-a842b.appspot.com",
  messagingSenderId: "984361453641",          
  appId: "1:984361453641:web:6c4389ee6a64bde5ed1798"
};
const app = initializeApp(firebaseConfig);  
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
