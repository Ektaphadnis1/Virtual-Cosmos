require('dotenv').config()
const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const mongoose = require('mongoose')

const app = express()
app.use(cors())

const server = http.createServer(app)
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
})

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.log('❌ MongoDB error:', err))

// User Schema
const userSchema = new mongoose.Schema({
    socketId: String,
    name: String,
    x: Number,
    y: Number,
    avatarIndex: Number,
    connectedTo: [String],
    lastSeen: { type: Date, default: Date.now }
})

const User = mongoose.model('User', userSchema)

// In-memory store for real-time positions
const users = {}

io.on('connection', (socket) => {
    console.log('User connected:', socket.id)

    socket.on('playerJoined', async (data) => {
        users[socket.id] = {
            id: socket.id,
            x: data.x,
            y: data.y,
            name: data.name,
            avatarIndex: data.avatarIndex ?? 0
        }

        // Save to MongoDB
        await User.findOneAndUpdate(
            { socketId: socket.id },
            {
                socketId: socket.id,
                name: data.name,
                x: data.x,
                y: data.y,
                avatarIndex: data.avatarIndex ?? 0,
                lastSeen: new Date()
            },
            { upsert: true, new: true }
        )

        io.emit('updatePlayers', users)
    })

    socket.on('playerMoved', async (data) => {
        if (users[socket.id]) {
            users[socket.id].x = data.x
            users[socket.id].y = data.y

            // Update position in MongoDB
            await User.findOneAndUpdate(
                { socketId: socket.id },
                { x: data.x, y: data.y, lastSeen: new Date() }
            )

            io.emit('updatePlayers', users)
        }
    })

    socket.on('disconnect', async () => {
        console.log('User disconnected:', socket.id)
        delete users[socket.id]

        // Remove from MongoDB
        await User.deleteOne({ socketId: socket.id })

        io.emit('updatePlayers', users)
    })

    socket.on('chatMessage', (data) => {
        io.emit('chatMessage', data)
    })
})

server.listen(process.env.PORT || 3001, () => {
    console.log('🚀 Server running on http://localhost:3001')
})