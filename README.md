
# Next.js 16 Firebase Auth

A **Next.js 16** application demonstrating **Firebase Authentication** (email/password) with global auth state, protected routes, and App Router structure.  
This project includes signup, login, and displaying the logged-in user's email across all pages using **React Context**.



## 🚀 Features

- Firebase Authentication (Email/Password)
- Sign Up and Login pages
- Global authentication state using React Context
- Show logged-in user email on all pages
- Protected routes ready for dashboard or other pages
- Next.js 16 App Router structure
- Tailwind CSS styling

---

## 📂 Folder Structure

```

my-nextjs-app/
├─ public/
├─ src/
│  ├─ app/
│  │   ├─ page.jsx          # Home page
│  │   ├─ signup/page.jsx   # Sign Up page
│  │   ├─ login/page.jsx    # Login page
│  ├─ components/           # Reusable components
│  │   ├─ Navbar.jsx
│  ├─ firebase/             # Firebase config
│  │   └─ firebase.js
│  └─ styles/               # Global/Tailwind CSS
│      └─ globals.css
├─ .env.local               # Firebase environment variables
├─ package.json
└─ next.config.js

````

---

## ⚡ Setup Instructions

1. **Clone the repository**
```bash
git clone https://github.com/your-username/nextjs16-firebase-auth.git
cd nextjs16-firebase-auth
````

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Create Firebase Project**

* Go to [Firebase Console](https://console.firebase.google.com/)
* Create a new project
* Enable **Email/Password Authentication**

4. **Add Firebase config in `.env.local`**

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
```

5. **Run the development server**

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠 Technologies Used

* [Next.js 16](https://nextjs.org/)
* [Firebase Authentication](https://firebase.google.com/docs/auth)
* [React Context](https://reactjs.org/docs/context.html)
* [Tailwind CSS](https://tailwindcss.com/)


## 🔒 Notes

* Logged-in user email is displayed using **AuthContext** (no email stored in URL)
* You can easily extend it with **protected routes, logout, and Firestore data storage**

---
