
import { motion } from "framer-motion";
import { Button } from "./ui/button";

const Hero = () => {
  return (
    <section id="home" className="min-h-screen  flex items-center justify-center ">
      <div className="max-w-6xl mx-auto text-center">

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex border border-zinc-700 rounded-full px-5 py-2 mb-8"
        >
          ⚡ AI Powered Code Reviews
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .2 }}
          className="text-6xl md:text-7xl font-bold leading-tight"
        >
          Review, Debug &
          <br />
          <span className="bg-linear-to-r from-blue-400 via-cyan-400 to-purple-500 bg-clip-text text-transparent">
            Improve Your Code
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .4 }}
          className="text-zinc-400 text-lg max-w-3xl mx-auto mt-8"
        >
          Get AI-powered reviews, detect bugs, optimize performance,
          fix security issues, and receive clean code suggestions in
          real time.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .6 }}
          className="flex justify-center gap-5 mt-10"
        >
          <Button className="rounded-full px-8 py-6">
            Start Reviewing
          </Button>

          <Button
            variant="ghost"
            className="rounded-full px-8 py-6"
          >
            Learn More
          </Button>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;