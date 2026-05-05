// import { useState, useEffect } from "react";
import { useContador } from "../hooks/useContador";

function Contador() {
  const { count, incrementar, resetear } = useContador();
  return (
    <div>
      <p>Has hecho clic {count} veces</p>
      <button onClick={incrementar}>Incrementar</button>
      <button onClick={resetear}>Reiniciar</button>
    </div>
  );
}

export default Contador;
