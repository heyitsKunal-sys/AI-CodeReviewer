import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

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

    <div className=" relative min-h-screen bg-linear-to-br from-[#0f172a] via-[#111827] to-black flex items-center justify-center">
      <Button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 flex items-center gap-2
  px-4 py-2 rounded-xl
  bg-white/10 backdrop-blur-md
  border border-white/20
  text-white
  hover:bg-cyan-500/20
  hover:border-cyan-400
  transition-all duration-300"
      >
        <ArrowLeft size={18} />
        Back To Home
      </Button>

      <div className="w-full max-w-md bg-[#1a1a2e]/80 backdrop-blur-lg border border-gray-700 rounded-3xl p-8 shadow-2xl">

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

          <Button
            type="submit"
            className="w-full py-5 rounded-xl bg-linear-to-r from-cyan-400 to-blue-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300"
          >
            Create Account
          </Button>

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