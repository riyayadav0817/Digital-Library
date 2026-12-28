# 📚 Digital Library 

**A Digital Library for Students — Learn, Share, and Access Study Materials Anywhere.** 
Digital Library is a web-based platform designed to help students access, upload, search, and download educational resources in one place. Students can use the platform to share notes and study materials, making learning easier and more accessible.

## 🌟 Features
- 🔐 **Secure Login:** Sign in using Google or Email and Password.
- 📤 **Upload Notes:** Upload educational materials and documents.
- 🔎 **Search Notes:** Find study materials by subject.
- 📥 **Download Notes:** Access and download available study resources.
- ☁️ **Cloud Storage:** Store documents using Firebase Storage.
- 🗄️ **Database Management:** Store notes information using Cloud Firestore.
- 📱 **Responsive Design:** Access the library from mobile phones, tablets, and computers.
- 🌍 **Anywhere Access:** Make educational resources available online to students.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Website styling |
| JavaScript | Website functionality |
| Firebase Authentication | User login |
| Firebase Firestore | Store notes information |
| Firebase Storage | Store uploaded files |
| Git & GitHub | Version control and project hosting |

## 📂 Project Structure

```text
Digital-Library/
│
├── index.html          # Login page
├── index.css           # Login page styling
│
├── dashboard.html      # Student dashboard
│
├── upload.html         # Upload study materials
├── upload.css          # Upload page styling
│
├── get.html            # Search and download notes
├── get.css             # Search page styling
│
├── firebase.js         # Firebase configuration
│
└── README.md           # Project documentation
```

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/riyayadav0817/Digital-Library.git
```

### 2. Open the Project

```bash
cd Digital-Library
```

Open the folder in Visual Studio Code.

### 3. Configure Firebase

1. Visit [Firebase Console](https://console.firebase.google.com/).
2. Create a Firebase project.
3. Register a Web App.
4. Copy your Firebase configuration.
5. Add the configuration to `firebase.js`.
6. Enable Authentication.
7. Enable Google and Email/Password sign-in.
8. Create a Cloud Firestore database.
9. Enable Firebase Storage.

### 4. Run the Website

Use the Live Server extension in Visual Studio Code.

Open:

```text
http://127.0.0.1:5500/index.html
```

## 📖 How to Use

### Student Login
- Open the website.
- Sign in using Google or Email and Password.
- Access the dashboard.

### Upload Study Materials
- Open the Upload Notes page.
- Enter the subject name.
- Enter the note type.
- Select a document.
- Click Upload.

### Search and Download Notes
- Open the Get Notes page.
- Enter the subject name.
- Click Search.
- Browse the available notes.
- Click Download to access a document.

## 🔥 Firebase Database Structure

### Firestore Collection: `notes`

Example document:

```json
{
  "subject": "Mathematics",
  "noteType": "PDF",
  "fileUrl": "Firebase Storage Download URL",
  "fileName": "math_notes.pdf",
  "uploadedBy": "USER_ID",
  "timestamp": "Server Timestamp"
}
```

### Firebase Storage

Uploaded files are stored under:

```text
notes/
   └── USER_ID/
       ├── math_notes.pdf
       ├── physics_notes.pdf
       └── chemistry_notes.pdf
```

## 🔒 Security

- Firebase Authentication protects student accounts.
- Firestore Security Rules control database access.
- Firebase Storage Security Rules control file uploads and downloads.
- Only authorized users should be allowed to upload or modify educational resources.
- File size and file type should be validated.

**Important:** Public access to study materials should not mean unrestricted database or storage write access. Configure appropriate Firebase security rules before deployment.

## 🌍 Deployment

The project can be deployed using:

- [Firebase Hosting](https://firebase.google.com/docs/hosting)
- [GitHub Pages](https://pages.github.com/)

Firebase Hosting is recommended because it integrates with your existing Firebase project.

## 🎯 Future Improvements

- [ ] Student registration and account management.
- [ ] Forgot Password functionality.
- [ ] Admin dashboard.
- [ ] Student profile management.
- [ ] Search by subject, semester, course, and category.
- [ ] PDF preview before downloading.
- [ ] Recently uploaded notes.
- [ ] Popular study materials.
- [ ] Like and bookmark notes.
- [ ] Report inappropriate or copyrighted uploads.
- [ ] File approval system for administrators.
- [ ] Improved mobile-friendly interface.

## 🤝 Contributing

Contributions and suggestions are welcome!

If you want to improve the project, you can fork this repository and submit a pull request.

## 👩‍💻 Author

**Riya Yadav**

GitHub: [@riyayadav0817](https://github.com/riyayadav0817)

## ❤️ Purpose

The purpose of this project is to make education more accessible by creating a common platform where students can share knowledge, exchange study materials, and learn together.

**Share Knowledge. Empower Students. Learn Without Limits.**

---

⭐ If you find this project useful, consider giving the repository a star!
