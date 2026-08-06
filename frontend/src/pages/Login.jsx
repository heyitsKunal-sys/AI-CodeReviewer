import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Link } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/login", form);

      alert("Login Successful");
      navigate("/review");
    } catch (err) {
      alert(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0f172a] via-[#111827] to-black flex items-center justify-center">
      <form
        onSubmit={handleSubmit}
        className=" bg-[#1a1a2e]/80 backdrop-blur-lg border border-gray-700 p-8 rounded-xl w-100 "
      >
        <h1 className="text-3xl text-white font-bold mb-6 text-center">
          Login
          
        </h1>
        <h2 className="text-lg text-white font-bold text-center mb-5 ml-3">
          CodeLensAI 🚀
        </h2>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded mb-4 bg-zinc-800 text-white outline-none"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 rounded mb-6 bg-zinc-800 text-white outline-none"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded"
        >
          Login
        </button>
        <div className="mt-6 text-center">
          <p className="text-zinc-400">
            Don't have an account?{" "}
            <Link
              to="/signup"
              className="text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Sign Up
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;