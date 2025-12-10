# Realtime Collaborative Document Editor

A **Realtime Collaborative Document Editor** built with **React.js**, **Node.js**, **Socket.IO**, and **MongoDB**.  
Supports multiple users editing the same document in real-time.

---

## Features

- Real-time collaboration across multiple users
- Autosave to MongoDB every 2 seconds
- Rich-text editor using Quill.js
- Responsive UI with React.js
- Backend with Node.js + Express + Socket.IO

---

## Tech Stack

- **Frontend:** React.js, Vite, Quill.js
- **Backend:** Node.js, Express, Socket.IO
- **Database:** MongoDB
- **Real-time Communication:** WebSockets via Socket.IO

---

## Installation

1. Clone the repository:

```bash
git clone https://github.com/nijdonga/realtime-doc-editor.git
cd realtime-doc-editor
```

2. Install backend dependencies:

```bash
cd backend
npm install
```

3. Install frontend dependencies:

```bash
cd ../frontend
npm install
```

4. Start MongoDB (if installed locally):

```bash
net start MongoDB
```

5. Run backend:

```bash
cd ../backend
npm start
```

6. Run frontend:

```bash
cd ../frontend
npm run dev
```

7. Open the browser at the URL Vite provides (usually http://localhost:5173)


## License

MIT License
