import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";

const navItems = [
  { name: "Home", id: "home" },
  { name: "Features", id: "features" },
  { name: "Get Started", route: "/login" },
];

const Navbar = () => {
  const [hovered, setHovered] = useState("Home");
  const navigate = useNavigate();

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const handleClick = (item) => {
    if (item.route) {
      navigate(item.route);
    } else {
      scrollToSection(item.id);
    }
  };

  return (
    <nav className="fixed top-5 left-1/2 -translate-x-1/2 border border-zinc-800 rounded-full px-6 py-3 backdrop-blur-md bg-black/40 shadow-lg z-50">
      <ul className="flex items-center gap-4">
        {navItems.map((item) => (
          <li
            key={item.name}
            className="relative list-none"
            onMouseEnter={() => setHovered(item.name)}
          >
            {hovered === item.name && (
              <motion.div
                layoutId="navbar-pill"
                className="absolute inset-0 bg-white rounded-full"
                transition={{
                  type: "spring",
                  stiffness: 500,
                  damping: 35,
                }}
              />
            )}

            <Button
              variant="ghost"
              onClick={() => handleClick(item)}
              className={`relative z-10 rounded-full px-6 transition-colors ${
                hovered === item.name
                  ? "text-black hover:text-black"
                  : "text-white hover:text-white"
              }`}
            >
              {item.name}
            </Button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;