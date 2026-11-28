import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";




const Login = () => {
  const navigate = useNavigate();


  const [form, setForm] = useState({
    email: "",
    password: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setError("");
    try {
      await api.post("/auth/login", form);
      navigate("/review");
    } catch (err) {
      setError(err.response?.data?.message || "Login Failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (

    <div className="relative min-h-screen bg-linear-to-br from-[#0f172a] via-[#111827] to-black flex items-center justify-center">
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

        {error && (
          <p className="mb-4 text-sm text-red-400" role="alert">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-xl bg-linear-to-r from-cyan-400 to-blue-600 text-white font-semibold hover:scale-[1.02] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Logging in..." : "Login"}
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