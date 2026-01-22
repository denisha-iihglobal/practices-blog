import { useState } from "react";
import { useNavigate } from "react-router-dom";
import z, { email } from "zod";

const SignUp = () => {
  const SignUpSchema = z.object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters long")
      .max(100, "Name must be at most 100 characters long")
      .nonempty("Name is required"),

    email: z
      .string()
      .min(5, "Email must be at least 5 characters long")
      .max(100, "Email must be at most 100 characters long")
      .email("Invalid email format")
      .nonempty("Email is required"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(100, "Password must be at most 100 characters long")
      .nonempty("Password is required"),
  });
  const userDetails = {
    name: "",
    email: "",
    password: "",
  };
  const [data, setData] = useState(userDetails);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const handleInput = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const result = SignUpSchema.safeParse(data);
    if (!result.success) {
      const fieldErrors = {};
      result.error.issues.forEach((err) => {
        fieldErrors[err.path[0]] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    localStorage.setItem("user", JSON.stringify(data));
    alert("Sign-Up Successful");
    navigate("/login");
  };
  return (
    <div>
      <div className="signUp">
        <form onSubmit={handleSubmit}>
          <div className="inputGroup">
            <h3>Sign Up Component</h3>
            <div>
              <input
                type="text"
                placeholder="Enter name"
                name="name"
                onChange={handleInput}
                className="input"
              />
              {errors.name && (
                <p style={{ color: "red", fontSize: "12px" }}>{errors.name}</p>
              )}
            </div>
            <div>
              <input
                type="email"
                placeholder="Enter email"
                name="email"
                onChange={handleInput}
                className="input"
              />
              {errors.email && (
                <p style={{ color: "red", fontSize: "12px" }}>{errors.email}</p>
              )}
            </div>
            <div>
              <input
                type="password"
                placeholder="Enter password"
                name="password"
                onChange={handleInput}
                className="input"
              />
              {errors.password && (
                <p style={{ color: "red", fontSize: "12px" }}>
                  {errors.password}
                </p>
              )}
            </div>
            <div className="buttonContainer">
              <button type="submit" className="btn">
                Sign-Up
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
export default SignUp;
