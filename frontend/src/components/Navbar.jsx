import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { Menu, X, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Technologies", id: "technologies" },
  { name: "How It Works", id: "how-it-works" },
  { name: "Testimonials", id: "testimonials" },
  { name: "Pricing", id: "pricing" },
  { name: "FAQ", id: "faq" },
];

const Navbar = () => {
  const [hovered, setHovered] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = useNavigate();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setMobileOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 w-full z-50 px-6 lg:px-12 py-5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">

          {/* Logo */}

          <div
            onClick={() => scrollToSection("home")}
            className="cursor-pointer flex items-center gap-2"
          >
            <Sparkles className="text-cyan-400" size={28} />

            <h1 className="text-2xl font-bold text-white">
              Code<span className="text-cyan-400">LensAI</span>
            </h1>
          </div>

          {/* Desktop Nav */}

          <div className="hidden lg:flex items-center">

            <ul className="flex items-center gap-2 rounded-full border border-zinc-800 bg-black/40 backdrop-blur-xl px-4 py-2 shadow-xl">

              {navItems.map((item) => (
                <li
                  key={item.name}
                  className="relative"
                  onMouseEnter={() => setHovered(item.name)}
                  onMouseLeave={() => setHovered("")}
                >
                  {hovered === item.name && (
                    <motion.div
                      layoutId="navbar-pill"
                      transition={{
                        type: "spring",
                        stiffness: 450,
                        damping: 35,
                      }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600"
                    />
                  )}

                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`relative z-10 px-5 py-2 rounded-full text-sm transition

                    ${
                      hovered === item.name
                        ? "text-white"
                        : "text-zinc-300 hover:text-white"
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Get Started */}

          <div className="hidden lg:block">
            <Button
              onClick={() => navigate("/login")}
              className="rounded-full px-8 bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition"
            >
              Get Started →
            </Button>
          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white"
          >
            {mobileOpen ? <X size={30} /> : <Menu size={30} />}
          </button>
        </div>

        {/* Mobile Menu */}

        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:hidden mt-5 rounded-3xl border border-zinc-800 bg-black/80 backdrop-blur-xl p-6"
          >
            <div className="flex flex-col gap-4">

              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-zinc-300 hover:text-cyan-400 transition"
                >
                  {item.name}
                </button>
              ))}

              <Button
                onClick={() => {
                  setMobileOpen(false);
                  navigate("/login");
                }}
                className="mt-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600"
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* Spacer */}

      <div className="h-24"></div>
    </>
  );
};

export default Navbar;