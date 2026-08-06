import { FaGithub, FaLinkedin } from "react-icons/fa";
import {  Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 py-6 mt-20">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">

        {/* Logo */}
        <div>
          <h2 className="text-xl font-bold text-white">
            Code<span className="text-blue-500">LensAI</span>
          </h2>
          <p className="text-sm text-zinc-500">
            AI-powered code reviews made simple.
          </p>
        </div>

       

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <FaGithub
            size={20}
            className="cursor-pointer text-zinc-400 hover:text-white transition"
          />
          <FaLinkedin
            size={20}
            className="cursor-pointer text-zinc-400 hover:text-blue-500 transition"
          />
          <Mail
            size={20}
            className="cursor-pointer text-zinc-400 hover:text-white transition"
          />
        </div>
      </div>

      <p className="text-center text-xs text-zinc-600 mt-6">
        © {new Date().getFullYear()} CodeReviewAI. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;