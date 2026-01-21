import { useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", {
        name,
        email,
        password
      });
      alert("Registered Successfully");
      navigate("/login");
    } catch (err) {
      alert("Registration Failed");
    }
  };

  return (
    <div className="flex h-screen justify-center items-center">
      <form className="bg-white p-6 shadow w-80" onSubmit={handleRegister}>
        <h2 className="text-xl mb-4">Register</h2>

        <input className="border p-2 w-full mb-2"
          placeholder="Name"
          onChange={e => setName(e.target.value)} />

        <input className="border p-2 w-full mb-2"
          placeholder="Email"
          onChange={e => setEmail(e.target.value)} />

        <input className="border p-2 w-full mb-2"
          type="password"
          placeholder="Password"
          onChange={e => setPassword(e.target.value)} />

        <button className="bg-green-600 text-white p-2 w-full">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;
