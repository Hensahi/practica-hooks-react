import { useState } from "react";

export const useForm = (initialForm = {}) => {
  const [formData, setFormData] = useState(initialForm);

  const onInputChange = ({ target }) => {
    const { name, value } = target;
    // setFormData(target.value);
    setFormData({
      ...formData,
      //El name va entre llaves porque es una propiedad dinamica, esto es js
      [name]: value,
    });
  };
  return {
    formData,
    onInputChange,
  };
};
