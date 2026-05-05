import { useCounter } from "../hooks/useCounter";

export const ContadorComponent = () => {
  const { contador, incrementar, resetear, decrementar } = useCounter(0);

  return (
    <>
      <h2>Contador: {contador}</h2>
      <button className="btn btn-primary" onClick={() => incrementar(5)}>
        +1
      </button>
      <button className="btn btn-danger" onClick={() => resetear()}>
        Reset
      </button>
      <button className="btn btn-warning" onClick={() => decrementar(5)}>
        -1
      </button>
    </>
  );
};
