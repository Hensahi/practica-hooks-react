import { useState, useEffect } from "react";

export const useContador = () => {
  const [count, setCount] = useState(0);

  const incrementar = () => {
    setCount((prev) => prev + 1);
  };
  const resetear = () => {
    setCount(0);
  };

  useEffect(() => {
    document.title = `Has hecho clic ${count} veces`;
  }, [count]);
  return {
    count,
    incrementar,
    resetear,
  };
};
