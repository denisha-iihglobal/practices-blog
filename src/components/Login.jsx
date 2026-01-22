import { useState } from "react";
import { useNavigate } from "react-router-dom";
import z from "zod";

const Login = () => {
  const LoginSchema = z.object({
    email: z
      .string()
      .min(5, "Email must be at least 5 characters long")
      .email("Invalid email format")
      .nonempty("Email is required"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .nonempty("Password is required"),
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const handleInput = (e) => {
    const { name, value } = e.target;
    if (name === "email") {
      setEmail(value);
    }
    if (name === "password") {
      setPassword(value);
    }
    setErrors({ ...errors, [name]: "" });
  };
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    const result = LoginSchema.safeParse({ email, password });
    if (!result.success) {
      const fieldErrors = {};
      result.error.issues.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    const storeUser = JSON.parse(localStorage.getItem("user"));
    if (storeUser.email === email && storeUser.password === password) {
      alert("Login Successful");
      e.target.reset();
      navigate("/list");
    } else {
      alert("Invalid Credentials");
      e.target.reset();
    }
  };
  return (
    <div className="signUp">
      <form onSubmit={handleSubmit}>
        <div className="inputGroup">
          <h2>Login Page</h2>
          <div>
            <input
              className="input"
              type="email"
              placeholder="Email"
              name="email"
              onChange={handleInput}
            />
            {errors.email && (
              <p style={{ color: "red", fontSize: "12px" }}>{errors.email}</p>
            )}
          </div>
          <div>
            <input
              className="input"
              type="password"
              placeholder="Password"
              name="password"
              onChange={handleInput}
            />
            {errors.password && (
              <p style={{ color: "red", fontSize: "12px" }}>
                {errors.password}
              </p>
            )}
          </div>
          <div className="buttonContainer">
            <button type="submit" className="btn">
              Login
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
