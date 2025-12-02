import { WebSocketServer } from "ws";
import http from "http";

// Création du serveur HTTP pour Render
const server = http.createServer();

// WebSocket
const wss = new WebSocketServer({ server });

console.log("Serveur WebSocket Render en ligne ✔️");

// Fonction broadcast
function sendAll(obj) {
    const msg = JSON.stringify(obj);
    wss.clients.forEach(c => {
        if (c.readyState === 1) c.send(msg);
    });
}

// Lorsqu'un client se connecte
wss.on("connection", (ws) => {
    console.log("Client connecté ✔️");
    ws.send(JSON.stringify({ type: "hello", msg: "Connecté au serveur Render" }));
});

// Lancement du serveur
const PORT = process.env.PORT || 10000;
server.listen(PORT, () => {
    console.log("Serveur lancé sur le port", PORT);
});
