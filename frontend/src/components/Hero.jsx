
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import CodeEditor from "./CodeEditor";

const Hero = () => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    document
      .getElementById("features")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden min-h-screen flex items-center">

      {/* Background Glow */}

      <div className="absolute -top-32 left-10 w-96 h-96 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-112.5 h-112.5 bg-purple-500/20 blur-[150px] rounded-full"></div>

      {/* Grid */}

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* Left */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
        >

          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-300 mb-8">

            ⚡ AI Powered Code Reviews

          </div>

          {/* Heading */}

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">

            Ship Better

            <span className="block bg-linear-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              Code with AI

            </span>

          </h1>

          {/* Description */}

          <p className="mt-8 text-zinc-400 text-lg leading-8 max-w-xl">

            Detect bugs, optimize performance, improve
            security, and receive intelligent code
            suggestions instantly with CodeLensAI.

          </p>

          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-5 mt-10">

            <Button
              onClick={() => navigate("/login")}
              className="rounded-full px-8 py-6 bg-linear-to-r from-cyan-400 to-blue-600 hover:scale-105 transition-all duration-300 shadow-xl shadow-cyan-500/30"
            >

              🚀 Start Reviewing

            </Button>

            <Button
              variant="ghost"
              onClick={handleLearnMore}
              className="rounded-full px-8 py-6 border-zinc-700 hover:bg-zinc-100"
            >

              Learn More

            </Button>

          </div>

          {/* Stats */}

          <div className="flex gap-10 mt-14 flex-wrap">

            <div>

              <h2 className="text-3xl font-bold text-cyan-400">

                10K+

              </h2>

              <p className="text-zinc-500">

                Reviews Generated

              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold text-cyan-400">

                99%

              </h2>

              <p className="text-zinc-500">

                Accuracy

              </p>

            </div>

            <div>

              <h2 className="text-3xl font-bold text-cyan-400">

                12+

              </h2>

              <p className="text-zinc-500">

                Languages

              </p>

            </div>

          </div>

        </motion.div>

        {/* Right */}

        <CodeEditor />

      </div>

    </section>
  );
};

export default Hero;