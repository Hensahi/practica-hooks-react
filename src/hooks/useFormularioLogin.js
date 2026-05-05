import { useState } from "react";

export const useFormularioLogin = (inputsData = {}) => {
  const [inputsForm, setInputsForm] = useState(inputsData);
  //   const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { email, password } = inputsForm;

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    setInputsForm({
      ...inputsForm,
      [name]: value,
    });
    console.log(name, value);

    // console.log("funciona");
  };

  //   const { emailForm, passwordForm } = inputsForm;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ email, password });
    if (!email.includes("@")) {
      console.log("el email es:", email); //el password llega vacio

      setError("El correo debe ser válido");
      return;
    }
    if (password.length < 6) {
      console.log("la constraseña es:", password); //el password llega vacio
      setError("La contraseña debe tener al menos 6 caracteres");
      return;
    }
    setError("");
    alert("Login exitoso");
    console.log(inputsForm);
  };

  return {
    handleSubmit,
    onInputChange,
    inputsForm,
    error,
  };
};
