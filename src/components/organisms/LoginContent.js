import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginContent() {
  const navigate = useNavigate();
  const [correoLogin, setCorreoLogin] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();


    const registrado = JSON.parse(localStorage.getItem("usuarioRegistrado"));

    if (registrado && registrado.correo === correoLogin) {
      alert(`Bienvenido ${registrado.nombre}✅`);
      localStorage.setItem("usuarioLogueado", JSON.stringify(registrado));
      navigate("/");
    } else {
      alert("❌ Usuario no encontrado");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Iniciar Sesión</h2>

        <form onSubmit={handleLogin}>
          <label>Correo:</label>
          <input
            type="email"
            placeholder="correo@dominio.com"
            required
            onChange={(e) => setCorreoLogin(e.target.value)}
          />

          <label>Contraseña:</label>
          <input type="password" placeholder="********" required />

          <button type="submit" className="boton-enviar">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

