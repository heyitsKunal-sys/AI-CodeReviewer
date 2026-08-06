import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";

const Signup = () => {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      return alert("Passwords do not match");
    }

    try {

      await api.post("/auth/register", {
        name,
        email,
        password
      });

      alert("Account Created Successfully");

      navigate("/login");

    } catch (err) {

      alert(
        err.response?.data?.message ||
        "Signup Failed"
      )

    }
  }

  return (
        
    <div className="min-h-screen bg-linear-to-br from-[#0f172a] via-[#111827] to-black flex items-center justify-center">

      <div className="w-105 bg-[#1a1a2e]/80 backdrop-blur-lg border border-gray-700 rounded-3xl p-8 shadow-2xl">

        <h1 className="text-4xl font-bold text-center text-white mb-2">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Join CodeLensAI 🚀
        </p>

        <form
          onSubmit={handleSignup}
          className="space-y-5"
        >

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#111827] border border-gray-700 text-white outline-none focus:border-cyan-400"
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#111827] border border-gray-700 text-white outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#111827] border border-gray-700 text-white outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-[#111827] border border-gray-700 text-white outline-none focus:border-cyan-400"
          />

          <button
            className="w-full py-3 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 text-white font-bold hover:scale-105 transition"
          >
            Create Account
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Already have an account?
          {" "}
          <Link
            to="/login"
            className="text-cyan-400 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>

    </div>
  );
    
}

export default Signup;