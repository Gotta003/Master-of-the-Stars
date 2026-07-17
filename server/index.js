const express = require('express');
const http = require('http');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
app.use(cors());

const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

let players = {};
let currentRound = null;

io.on('connection', (socket) => {
    console.log(`Player connected: ${socket.id}`);

    // Generate lobby code when first player connects
    if (Object.keys(players).length === 0) {
        const lobbyCode = Math.random().toString(36).substring(2, 8).toUpperCase();
        socket.emit('lobby_code', lobbyCode);
        console.log(`Lobby code generated: ${lobbyCode}`);
    }

    socket.on('join_game', (name) => {
        players[socket.id] = { name, score: 0 };
        io.emit('players_update', Object.values(players));
        console.log(`Player ${name} joined the game`);
    });

    // ADD THIS EVENT HANDLER - This is what's missing!
    socket.on('start_game', () => {
        console.log(`Start game requested by: ${players[socket.id]?.name}`);
        io.emit('game_started');
        console.log('Game started event broadcasted to all clients');
    });

    socket.on('start_round', (roundType) => {
        currentRound = roundType;
        io.emit('round_started', roundType);
        console.log(`Round started: ${roundType}`);
    });

    socket.on('submit_answer', (data) => {
        console.log(`${players[socket.id].name} answered:`, data);
        // Update score, process answer
    });

    socket.on('update_score', ({ playerId, score }) => {
        if (players[playerId]) {
            players[playerId].score = score;
            io.emit('players_update', Object.values(players));
            console.log(`Score updated for ${players[playerId].name}: ${score}`);
        }
    });

    socket.on('disconnect', () => {
        console.log(`Player disconnected: ${socket.id}`);
        delete players[socket.id];
        io.emit('players_update', Object.values(players));
    });
});

server.listen(3001, () => {
    console.log("Server Running on http://localhost:3001");
});