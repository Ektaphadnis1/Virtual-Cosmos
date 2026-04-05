# 🌌 Virtual Cosmos

A real-time 2D virtual space where users can move around and interact with each other through proximity-based chat.

## ✨ Features

- 🕹️ 2D virtual environment with animated avatars
- 👥 Real-time multiplayer using Socket.IO
- 📡 Proximity detection — chat opens when users get close
- 💬 Auto chat connect/disconnect based on distance
- 🎨 Custom boy/girl avatars drawn with PixiJS
- 💾 MongoDB integration for user session storage
- 🏷️ Custom name entry before joining

## 🛠️ Tech Stack

| Part | Technology |
|---|---|
| Frontend | React + Vite |
| Canvas/Avatars | PixiJS |
| Real-time | Socket.IO |
| Backend | Node.js + Express |
| Database | MongoDB Atlas |

## 🚀 Setup & Run

### Prerequisites
- Node.js v18+
- MongoDB Atlas account

### 1. Clone the repository

git clone https://github.com/Ektaphadnis1/Virtual-Cosmos.git
cd Virtual-Cosmos

### 2. Setup the server

cd server
npm install

Create a .env file in the server/ folder:

MONGO_URI=your_mongodb_connection_string
PORT=3001

Start the server:

node index.js

### 3. Setup the client

cd ../client
npm install
npm run dev

### 4. Open the app

Go to http://localhost:5173 in your browser.
Open multiple tabs to test multiplayer!

## 🎮 How to Play

1. Enter your name on the landing screen
2. Use Arrow Keys or WASD to move your avatar
3. Move close to another player → chat opens automatically
4. Move away → chat closes automatically

## 📁 Project Structure

virtual-cosmos/
├── client/          # React frontend
│   ├── src/
│   │   ├── App.jsx      # Entry + name screen
│   │   └── Game.jsx     # PixiJS canvas + game logic
│   └── index.html
└── server/          # Node.js backend
    └── index.js         # Express + Socket.IO + MongoDB

## 👩‍💻 Made by Ekta Phadnis