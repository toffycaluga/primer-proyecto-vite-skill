import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const tareas = [
    "Practicar componentes de React",
    "Comprender el uso de JSX",
    "Preparar la base del frontend para MERN",
    "Aplicar estios con CSS",
    "Avanzar en el aprendizaje del stack MERN",
  ];

  return (
    <main className="contenedor">
      <h1>
        Primer proyecto React con vite para <span>Skillnest</span>
      </h1>
      <p className="descripcion">
        Esta aplicación forma parte de mi aprendizaje en React dentro del stack MeRN
      </p>
      <section className="tarjeta">
        <h2>Objetivo de la práctica :</h2>
        <ul className="lista-tareas">
          {tareas.map((tarea, index) => (
            <li key={index}>{tarea}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
