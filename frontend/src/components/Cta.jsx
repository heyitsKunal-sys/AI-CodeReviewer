import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="relative overflow-hidden bg-black py-24 sm:py-32">

      {/* Aurora Background */}

      <div className="absolute inset-0">

        <div className="absolute left-1/2 top-0 h-125 w-125 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[150px]" />

        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-purple-500/10 blur-[120px]" />

      </div>

      <div className="relative mx-auto max-w-6xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="
            rounded-[32px]
            border
            border-zinc-800
            bg-zinc-900/60
            backdrop-blur-xl
            p-8
            md:p-16
            text-center
            shadow-2xl
          "
        >

          {/* Badge */}

          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-cyan-300">

            <Sparkles className="h-4 w-4" />

            AI Powered Code Reviews

          </div>

          {/* Heading */}

          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .2 }}
            viewport={{ once: true }}
            className="mt-8 text-4xl font-bold leading-tight text-white md:text-6xl"
          >
            Ready to Build
            <br />

            <span className="bg-linear-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">

              Better Software?

            </span>

          </motion.h2>

          {/* Description */}

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .35 }}
            viewport={{ once: true }}
            className="mx-auto mt-8 max-w-3xl text-base leading-8 text-zinc-400 md:text-lg"
          >
            Join thousands of developers using CodeLensAI to detect bugs,
            improve performance, strengthen security, and write cleaner,
            production-ready code with AI.
          </motion.p>

          {/* Buttons */}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: .5 }}
            viewport={{ once: true }}
            className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row"
          >

            <Link to="/login">

              <button
                className="
                  group
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-full
                  bg-linear-to-r
                  from-cyan-500
                  via-blue-600
                  to-purple-600
                  px-8
                  py-4
                  text-lg
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:scale-105
                  hover:shadow-xl
                  hover:shadow-cyan-500/30
                "
              >

                Start Reviewing

                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />

              </button>

            </Link>

            <a href="#pricing">

              <button
                className="
                  rounded-full
                  border
                  border-zinc-700
                  bg-zinc-900
                  px-8
                  py-4
                  text-lg
                  font-semibold
                  text-white
                  transition-all
                  duration-300
                  hover:border-cyan-400
                  hover:bg-zinc-800
                "
              >

                View Pricing

              </button>

            </a>

          </motion.div>

          {/* Bottom Stats */}

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-zinc-800 pt-10 sm:grid-cols-3">

            <div>

              <h3 className="text-3xl font-bold text-cyan-400">
                10K+
              </h3>

              <p className="mt-2 text-zinc-400">
                AI Reviews Generated
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-bold text-cyan-400">
                99.9%
              </h3>

              <p className="mt-2 text-zinc-400">
                Uptime
              </p>

            </div>

            <div>

              <h3 className="text-3xl font-bold text-cyan-400">
                4.9★
              </h3>

              <p className="mt-2 text-zinc-400">
                Developer Satisfaction
              </p>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default CTA;