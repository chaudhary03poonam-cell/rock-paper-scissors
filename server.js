const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

let players = {};
let choices = {};

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  if (Object.keys(players).length >= 2) {
    socket.emit("full");
    return;
  }

  players[socket.id] = {
    id: socket.id,
    score: 0
  };

  io.emit("players", players);

  socket.on("choice", (choice) => {
    choices[socket.id] = choice;

    if (Object.keys(choices).length === 2) {
      const ids = Object.keys(choices);
      const p1 = ids[0];
      const p2 = ids[1];

      const c1 = choices[p1];
      const c2 = choices[p2];

      let result = "";

      if (c1 === c2) {
        result = "Draw!";
      } else if (
        (c1 === "rock" && c2 === "scissors") ||
        (c1 === "paper" && c2 === "rock") ||
        (c1 === "scissors" && c2 === "paper")
      ) {
        players[p1].score++;
        result = "Player 1 wins this round!";
      } else {
        players[p2].score++;
        result = "Player 2 wins this round!";
      }

      io.emit("result", {
        result,
        choices,
        players
      });

      choices = {};
    }
  });

  socket.on("disconnect", () => {
    delete players[socket.id];
    delete choices[socket.id];
    io.emit("players", players);
    io.emit("message", "A player left. Waiting for players...");
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, "0.0.0.0", () => {
  console.log(`Game running on port ${PORT}`);
});