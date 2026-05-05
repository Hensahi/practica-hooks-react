import { useState } from "react";

export const useCounter = (valorInicial = 0) => {
  const [contador, setContador] = useState(valorInicial);

  const incrementar = (valor = 1) => {
    setContador((prev) => prev + valor);
  };
  const resetear = () => {
    setContador(0);
  };
  const decrementar = (valor = 1) => {
    if (contador === 0) return;
    setContador((prev) => prev - valor);
  };
  return {
    contador,
    incrementar,
    resetear,
    decrementar,
  };
};
