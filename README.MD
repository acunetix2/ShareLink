
````markdown
# 📡 ShareLink

ShareLink is a **file-sharing platform** built with the **MERN stack (MongoDB, Express, React, Node.js)**.  
It allows users to securely **upload, share, and download** files (photos, music, and videos) between devices without using cables.  

---

## ✨ Features
- 📤 **Upload files** with drag & drop or manual selection
- 🔗 **Generate shareable links** after upload
- 📥 **Download files** easily via provided links
- 🎨 **Modern UI** with Tailwind CSS & shadcn/ui
- ⚡ **Progress bar & alerts** for uploads
- 🔒 **Secure storage** with MongoDB backend
- 🌐 Works both **online and offline**

---

## 🛠️ Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, shadcn/ui
- **Backend:** Node.js, Express.js, Multer (file uploads)
- **Database:** MongoDB (Atlas or local instance)
- **Hosting Options:** Vercel / Netlify (frontend) + Render / Railway / Heroku (backend)

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
git clone https://github.com/acunetix2/ShareLink.git
cd ShareLink
````

### 2. Install Dependencies

#### Backend

```bash
cd server
npm install
```

#### Frontend

```bash
cd client
npm install
```

### 3. Environment Variables

Create a `.env` file in the **server** folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sharelink   # or your MongoDB Atlas URI
JWT_SECRET=your_secret_key
```

### 4. Run the Project

#### Backend

```bash
cd server
npm run dev
```

#### Frontend

```bash
cd client
npm run dev
```

Now visit 👉 `http://localhost:5173` (React frontend)
Backend runs on 👉 `http://localhost:5000`

---

## 🌍 Deployment Guide

* **Frontend:**

  * Run `npm run build` inside `client`
  * Deploy `/build` folder to **Vercel** or **Netlify**

* **Backend:**

  * Deploy to **Render**, **Railway**, or **Heroku**
  * Make sure your `.env` variables are set in hosting dashboard

* **Database:**

  * Use **MongoDB Atlas** free cluster

---

## 📸 Screenshots

### Upload Page

*(drag & drop area with progress bar)*

### Share Link Popup

*(copy/share link after successful upload)*

---

## 🤝 Contributing

Pull requests are welcome!
For major changes, please open an issue first to discuss what you would like to change.

---

## 📜 License

This project is licensed under the **MIT License**.

---

## 👨‍💻 Author

**Iddy Chesire**
🚀 GitHub: [acunetix2](https://github.com/acunetix2)

```
