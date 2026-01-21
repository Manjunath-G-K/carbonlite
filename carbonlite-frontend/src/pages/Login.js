import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("userId", res.data.id);
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form className="bg-white p-6 shadow w-80" onSubmit={handleLogin}>
        <h2 className="text-xl mb-4">Login</h2>

        <input className="border p-2 w-full mb-2"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)} />

        <input className="border p-2 w-full mb-2"
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)} />

        <button className="bg-blue-600 text-white p-2 w-full">
          Login
        </button>
        <p className="text-center mt-4">
          Don’t have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer underline"
            onClick={() => window.location.href = "/register"}
          >
            Register
          </span>
        </p>

      </form>
    </div>
  );
}

export default Login;
