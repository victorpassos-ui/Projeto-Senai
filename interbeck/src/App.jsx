import { useEffect, useState } from "react";
import "./App.css";

export default function App() {
  const [running, setRunning] = useState(false);
  const [program, setProgram] = useState(null);
  const [cycles, setCycles] = useState(0);
  const [time, setTime] = useState(0);

  // simulação de operação
  useEffect(() => {
    let interval;

    if (running && program) {
      interval = setInterval(() => {
        setCycles((c) => c + 1);
        setTime((t) => t + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running, program]);

  function start() {
    if (program) {
      setRunning(true);
    } else {
      alert("Selecione um programa primeiro!");
    }
  }

  function stop() {
    setRunning(false);
  }

  return (
    <div className="container">
      <header className="header">
        <h1>⚙️ Projeto Robô</h1>
        <span>Monitoramento de Robô</span>
      </header>

      {/* STATUS PRINCIPAL */}
      <div className="status-main">
        <div className={running ? "status on" : "status off"}>
          {running ? "● EM EXECUÇÃO" : "● PARADO"}
        </div>
      </div>

      <div className="grid">
        {/* CONTROLE */}
        <div className="card">
          <h3>Controle</h3>

          <button className="btn" onClick={start}>
            ▶ Iniciar
          </button>

          <button className="btn" onClick={() => setProgram(1)}>
            Rampa 1
          </button>
          <button className="btn" onClick={() => setProgram(2)}>
            Rampa 2
          </button>
          <button className="btn" onClick={() => setProgram(3)}>
            Rampa 3
          </button>

          <button className="btn stop" onClick={stop}>
            ⛔ Parar
          </button>
        </div>

        {/* STATUS DETALHADO */}
        <div className="card">
          <h3>Status</h3>

          <Indicator label="Em Execução" active={running} color="green" />
          <Indicator label="Parado" active={!running} color="red" />
          <Indicator label="Programa Selecionado" active={!!program} color="blue" />

          <p className="info">Programa atual: {program || "-"}</p>
        </div>

        {/* DADOS */}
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

        {/* ROBÔ */}
        <div className="card">
          <h3>Robô</h3>

          <div className={running ? "robot active" : "robot"}>
            <img
              src="https://images.unsplash.com/photo-1637002722490-5f8ceed9774c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Njh8fHJvYiVDMyVCNHxlbnwwfHwwfHx8MA%3D%3D"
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