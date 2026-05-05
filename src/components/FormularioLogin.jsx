import { useFormularioLogin } from "../hooks/useFormularioLogin";

function FormularioLogin() {
  const inputsData = {
    email: "",
    password: "",
  };

  // useFormularioLogin(inputsData);
  const { handleSubmit, onInputChange, inputsForm, error } =
    useFormularioLogin(inputsData);
  const { email, password } = inputsForm;

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Correo electrónico"
        name="email"
        value={email}
        onChange={onInputChange}
      />
      <input
        type="password"
        placeholder="Contraseña"
        name="password"
        value={password}
        onChange={onInputChange}
      />
      <button type="submit">Ingresar</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </form>
  );
}

export default FormularioLogin;
