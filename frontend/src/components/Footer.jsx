import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaTwitter,
} from "react-icons/fa";
import { Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-800 bg-black">

      {/* Background Glow */}

      <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute right-0 bottom-0 h-72 w-72 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 py-16">

        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">

          {/* Logo */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold">

              <span className="bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

                CodeLensAI

              </span>

            </h2>

            <p className="mt-5 text-sm leading-7 text-zinc-400">
              AI-powered code reviews that help developers write
              cleaner, faster, and more secure software with
              intelligent suggestions powered by Gemini AI.
            </p>
          </motion.div>

          {/* Product */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .1 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-5 text-lg font-semibold text-white">
              Product
            </h3>

            <ul className="space-y-4 text-zinc-400">

              <li className="cursor-pointer transition hover:text-cyan-400">
                Features
              </li>

              <li className="cursor-pointer transition hover:text-cyan-400">
                Pricing
              </li>

              <li className="cursor-pointer transition hover:text-cyan-400">
                FAQ
              </li>

              <li className="cursor-pointer transition hover:text-cyan-400">
                Reviews
              </li>

            </ul>

          </motion.div>

          {/* Resources */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
          >

            <h3 className="mb-5 text-lg font-semibold text-white">
              Resources
            </h3>

            <ul className="space-y-4 text-zinc-400">

              <li className="cursor-pointer transition hover:text-cyan-400">
                Documentation
              </li>

              <li className="cursor-pointer transition hover:text-cyan-400">
                Privacy Policy
              </li>

              <li className="cursor-pointer transition hover:text-cyan-400">
                Terms of Service
              </li>

              <li className="cursor-pointer transition hover:text-cyan-400">
                Contact
              </li>

            </ul>

          </motion.div>

          {/* Connect */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: .3 }}
            viewport={{ once: true }}
          >

            <h3 className="mb-5 text-lg font-semibold text-white">
              Connect
            </h3>

            <div className="flex gap-4">

              <a
                href="#"
                className="rounded-full border border-zinc-800 bg-zinc-900 p-3 transition hover:-translate-y-1 hover:border-cyan-400 hover:text-cyan-400"
              >
                <FaGithub size={20} />
              </a>

              <a
                href="#"
                className="rounded-full border border-zinc-800 bg-zinc-900 p-3 transition hover:-translate-y-1 hover:border-blue-500 hover:text-blue-500"
              >
                <FaLinkedin size={20} />
              </a>

              <a
                href="#"
                className="rounded-full border border-zinc-800 bg-zinc-900 p-3 transition hover:-translate-y-1 hover:border-sky-400 hover:text-sky-400"
              >
                <FaTwitter size={20} />
              </a>

              <a
                href="mailto:hello@codelensai.com"
                className="rounded-full border border-zinc-800 bg-zinc-900 p-3 transition hover:-translate-y-1 hover:border-purple-400 hover:text-purple-400"
              >
                <Mail size={20} />
              </a>

            </div>

            <p className="mt-6 text-sm text-zinc-500">
              Building the future of AI-assisted development.
            </p>

          </motion.div>

        </div>

        {/* Bottom */}

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 text-sm text-zinc-500 md:flex-row">

          <p>
            © {new Date().getFullYear()} CodeLensAI. All rights reserved.
          </p>

          <p>
            Built with ❤️ using React, Node.js & Gemini AI
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;