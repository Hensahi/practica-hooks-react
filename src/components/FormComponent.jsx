import { useForm } from "../hooks/useForm";

export const FormComponent = () => {
  const initialForm = {
    username: "",
    email: "",
    password: "",
  };
  const { formData, onInputChange } = useForm(initialForm);

  //Desestructuracion del formData:
  const { username, email, password } = formData;

  const handleOnSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <form onSubmit={handleOnSubmit}>
      <div className="form-group">
        <label htmlFor="exampleInputUsername1">Username</label>
        <input
          type="text"
          className="form-control"
          id="username"
          name="username"
          placeholder="Enter your username"
          value={username}
          onChange={onInputChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="exampleInputEmail1">Email address</label>
        <input
          type="email"
          className="form-control"
          id="email"
          name="email"
          placeholder="Enter email"
          value={email}
          onChange={onInputChange}
        />
      </div>
      <div className="form-group">
        <label htmlFor="exampleInputPassword1">Password</label>
        <input
          type="password"
          className="form-control"
          id="password"
          name="password"
          placeholder="Password"
          value={password}
          onChange={onInputChange}
        />
      </div>

      <button type="submit" className="btn btn-primary">
        Submit
      </button>
    </form>
  );
};
