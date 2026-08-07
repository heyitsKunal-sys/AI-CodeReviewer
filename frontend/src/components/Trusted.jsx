import MarqueeImport from "react-fast-marquee";
import { motion } from "framer-motion";

const Marquee = MarqueeImport?.default ?? MarqueeImport;

import {
  FaReact,
  FaNodeJs,
  FaDocker,
  FaPython,
  FaJava,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiJavascript,
  SiTypescript,
  SiTailwindcss,
  SiJsonwebtokens,
} from "react-icons/si";

import { FcGoogle } from "react-icons/fc";

const technologies = [
  {
    name: "React",
    icon: <FaReact className="text-sky-400 text-5xl" />,
  },
  {
    name: "Node.js",
    icon: <FaNodeJs className="text-green-500 text-5xl" />,
  },
  {
    name: "Express",
    icon: <SiExpress className="text-white text-5xl" />,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb className="text-green-400 text-5xl" />,
  },
  {
    name: "Gemini AI",
    icon: <FcGoogle className="text-5xl" />,
  },
  {
    name: "JavaScript",
    icon: <SiJavascript className="text-yellow-400 text-5xl" />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript className="text-blue-500 text-5xl" />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss className="text-cyan-400 text-5xl" />,
  },
  {
    name: "JWT",
    icon: <SiJsonwebtokens className="text-orange-400 text-5xl" />,
  },
  {
    name: "Docker",
    icon: <FaDocker className="text-blue-500 text-5xl" />,
  },
  {
    name: "Python",
    icon: <FaPython className="text-yellow-500 text-5xl" />,
  },
  {
    name: "Java",
    icon: <FaJava className="text-red-500 text-5xl" />,
  },
];

const Trusted = () => {
  return (
    <section className="relative overflow-hidden bg-black py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-cyan-400 uppercase tracking-widest font-semibold">
            Built With
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            Industry Leading Technologies
          </h2>

          <p className="mt-5 text-lg text-zinc-400 max-w-3xl mx-auto">
            CodeLensAI combines modern technologies with AI to deliver
            intelligent, secure and lightning-fast code reviews.
          </p>
        </motion.div>

        {/* Marquee */}

        <Marquee
          speed={45}
          gradient={false}
          pauseOnHover
        >
          {technologies.map((tech) => (
            <div key={tech.name} className="mx-4">

              <div
                className="
                  group
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-zinc-800
                  bg-zinc-900/60
                  backdrop-blur-xl
                  px-7
                  py-5
                  transition-all
                  duration-300
                  hover:border-cyan-400
                  hover:shadow-xl
                  hover:shadow-cyan-500/20
                  hover:-translate-y-1
                "
              >

                <div className="transition-transform duration-300 group-hover:rotate-12">
                  {tech.icon}
                </div>

                <span className="text-xl font-semibold text-white whitespace-nowrap">
                  {tech.name}
                </span>

              </div>

            </div>
          ))}
        </Marquee>

      </div>

    </section>
  );
};

export default Trusted;