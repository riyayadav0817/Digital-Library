
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";

import {
  getAuth,
  GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import {
  getFirestore
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

import {
  getStorage
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyAY0fSk0tB5IeT0z12nX3DhWmqmYGEVYcM",
  authDomain: "notes-portal-a842b.firebaseapp.com",
  projectId: "notes-portal-a842b",
  storageBucket: "notes-portal-a842b.appspot.com",
  messagingSenderId: "984361453641",          
  appId: "1:984361453641:web:6c4389ee6a64bde5ed1798"
};
<<<<<<< HEAD

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const storage = getStorage(app);

rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /notes/{noteId} {

      // Logged-in students can read shared notes
      allow read: if request.auth != null;

      // Students can upload metadata for themselves
      allow create: if request.auth != null
        && request.resource.data.uploadedBy == request.auth.uid
        && request.resource.data.subject is string
        && request.resource.data.noteType is string
        && request.resource.data.fileUrl is string
        && request.resource.data.fileName is string
        && request.resource.data.storagePath is string;

      // Only the uploader can modify or delete their notes
      allow update, delete: if request.auth != null
        && resource.data.uploadedBy == request.auth.uid
        && request.resource.data.uploadedBy == request.auth.uid;
    }
  }
}

rules_version = '2';

service firebase.storage {
  match /b/{bucket}/o {

    match /notes/{userId}/{fileName} {

      // Authenticated students can access shared notes
      allow read: if request.auth != null;

      // Students can upload only to their own folder
      allow write: if request.auth != null
        && request.auth.uid == userId
        && request.resource != null
        && request.resource.size < 10 * 1024 * 1024
        && request.resource.contentType.matches(
          'application/pdf|application/msword|application/vnd.openxmlformats-officedocument.wordprocessingml.document'
        );
    }
  }
}
=======
const app = initializeApp(firebaseConfig);  
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
>>>>>>> 78407842926cf4b5362537dbe07ec6f42b99b16f
