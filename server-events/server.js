import express, { json } from 'express';
import cors from 'cors';
const app = express();

app.use(cors());
app.use(json());

// Armazena as conexões ativas dos clientes
let clients = [];

// Endpoint para o Node-RED enviar os dados processados
app.post('/update-robot', (req, res) => {
    const newData = req.body;

    console.log("log node-red:", newData);

    let parsedData = {};

    if (newData.status_robo) {
        if (newData.status_robo.includes("Rampa 1")) {
            parsedData = { running: true, program: 1 };
        }
        else if (newData.status_robo.includes("Rampa 2")) {
            parsedData = { running: true, program: 2 };
        }
        else if (newData.status_robo.includes("Rampa 3")) {
            parsedData = { running: true, program: 3 };
        }
        else if (newData.status_robo.toLowerCase().includes("parado")) {
            parsedData = { running: false };
        }
    }

    // Envia os dados convertidos para todos os clientes conectados via SSE
    clients.forEach(client => {
        client.response.write(`data: ${JSON.stringify(parsedData)}\n\n`);
    });

    res.status(200).send({ message: "Dados replicados para o dashboard" });
});

// Endpoint SSE para o frontend
app.get('/events', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Mensagem inicial
    res.write("data: conectado\n\n");

    const clientId = Date.now();
    const newClient = { id: clientId, response: res };
    clients.push(newClient);

    req.on('close', () => {
        clients = clients.filter(client => client.id !== clientId);
    });
});

app.listen(3001, () => {
    console.log('Servidor de Eventos rodando na porta 3001');
});