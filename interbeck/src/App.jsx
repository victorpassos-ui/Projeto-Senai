import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [running, setRunning] = useState(false);
  const [program, setProgram] = useState(null);
  const [cycles, setCycles] = useState(0);
  const [time, setTime] = useState(0);

  useEffect(() => {
    let interval;

    if (running && program) {
      interval = setInterval(() => {
        setCycles((c) => c + 1);
        setTime((t) => t + 1);
      }, 1000);
    }

    const eventSource = new EventSource("http://localhost:3001/events");

    eventSource.onmessage = (event) => {
      console.log("RAW:", event.data);

      // 🔥 ignora mensagem inicial do backend
      if (event.data === "conectado") return;

      try {
        const data = JSON.parse(event.data);
        console.log("DADOS DO ROBÔ:", data);

        // ATUALIZA STATUS
        if (data.running !== undefined) {
          setRunning(data.running);
        }

        // ATUALIZA RAMPA
        if (data.program !== undefined) {
          setProgram(data.program);
        }

      } catch (e) {
        console.error("Erro no JSON:", e);
      }
    };

    return () => {
      clearInterval(interval);
      eventSource.close();
    };
  }, [running, program]);

  return (
    <div className="container">
      <header className="header">
        <h1>⚙️ Projeto Robô</h1>
        <span>Monitoramento de Robô</span>
      </header>

      <div className="status-main">
        <div className={running ? "status on" : "status off"}>
          {running ? "● EM EXECUÇÃO" : "● PARADO"}
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3>Análise de Movimento</h3>

          <p className="info">
            Situação: {running ? "Em execução" : "Parado"}
          </p>

          <p className="info">
            Movimento: {running ? "Indo para rampa " + program : "Parado"}
          </p>

          <p className="info">
            Rampa atual: {program !== null ? program : "-"}
          </p>
        </div>

        <div className="card">
          <h3>Status</h3>

          <Indicator label="Em Execução" active={running} color="green" />
          <Indicator label="Parado" active={!running} color="red" />
          <Indicator label="Rampa Selecionada" active={!!program} color="blue" />

          <p className="info">Rampa: {program !== null ? program : "-"}</p>
        </div>

        <div className="card">
          <h3>Dados</h3>

          <div className="data">
            <span>Ciclos</span>
            <strong>{cycles}</strong>
          </div>

          <div className="data">
            <span>Tempo (s)</span>
            <strong>{time}</strong>
          </div>

          <div className="data">
            <span>Velocidade</span>
            <strong>{running ? "120 mm/s" : "0 mm/s"}</strong>
          </div>
        </div>

        <div className="card">
          <h3>Robô</h3>

          <div className={running ? "robot active" : "robot"}>
            <img
              src="https://images.unsplash.com/photo-1637002722490-5f8ceed9774c?w=500&auto=format&fit=crop&q=60"
              alt="robot"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function Indicator({ label, active, color }) {
  return (
    <div className="indicator">
      <div
        className={`led ${active ? "on" : ""}`}
        style={{ background: active ? color : "#333" }}
      />
      <span>{label}</span>
    </div>
  );
}