import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const Navbar = () => {
  const [hovered, setHovered] = useState("Home");

  return (
    <div className="fixed top-5 left-1/2 -translate-x-1/2 flex items-center justify-center py-3 px-10 bg-black rounded-full shadow-lg z-10">
      <ul className="flex items-center gap-4 text-xl">
        {["Home", "Features", "Get Started"].map((item) => (
          <li
            key={item}
            className="relative list-none"
            onMouseEnter={() => setHovered(item)}
          >
            {hovered === item && (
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
              className={`relative z-10 rounded-full px-6 ${
                hovered === item
                  ? "text-black hover:text-black"
                  : "text-white hover:text-white"
              }`}
            >
              {item}
            </Button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;