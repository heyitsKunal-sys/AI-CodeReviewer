import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileCode2,
  Bot,
  Bug,
  Rocket,
} from "lucide-react";

const steps = [
  {
    icon: FileCode2,
    title: "Paste Your Code",
    description:
      "Paste your JavaScript, Python, Java, or C++ code into the Monaco Editor for analysis.",
  },
  {
    icon: Bot,
    title: "AI Analyzes",
    description:
      "Our AI scans your code for bugs, security vulnerabilities, code smells, and performance issues.",
  },
  {
    icon: Bug,
    title: "Get Smart Suggestions",
    description:
      "Receive clear explanations, optimized solutions, and best practice recommendations instantly.",
  },
  {
    icon: Rocket,
    title: "Build Better Software",
    description:
      "Apply AI recommendations and ship cleaner, faster, and production-ready code with confidence.",
  },
];

const HowItWorks = () => {
  return (
    <section className="relative overflow-hidden bg-black py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="absolute right-0 top-1/2 h-96 w-96 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[140px]" />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-[0.3em] text-cyan-400 font-semibold">
            Workflow
          </p>

          <h2 className="mt-4 text-4xl md:text-5xl font-bold text-white">
            How CodeLensAI Works
          </h2>

          <p className="mt-5 text-zinc-400 max-w-3xl mx-auto text-lg">
            Review your code in seconds with a simple four-step AI-powered workflow.
          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative mt-25">

          {/* Connecting Line */}

          <div className="hidden lg:block absolute top-12 left-0 w-full h-0.5 bg-linear-to-r from-cyan-500 via-blue-500 to-purple-500" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">

            {steps.map((step, index) => {

              const Icon = step.icon;

              return (

                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: .5,
                    delay: index * .15,
                  }}
                  viewport={{ once: true }}
                >

                  <Card className="relative bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl hover:border-cyan-400 hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-2 h-full">

                    <CardContent className="p-8 text-center">

                      {/* Number */}

                      <div className="absolute top-1 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-linear-to-r from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-white shadow-lg">
                        {index + 1}
                      </div>

                      {/* Icon */}

                      <div className="mx-auto mt-6 flex h-20 w-20 items-center justify-center rounded-full bg-linear-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20">

                        <Icon className="w-10 h-10 text-cyan-400" />

                      </div>

                      {/* Title */}

                      <h3 className="mt-6 text-2xl font-semibold text-white">

                        {step.title}

                      </h3>

                      {/* Description */}

                      <p className="mt-4 text-zinc-400 leading-7">

                        {step.description}

                      </p>

                    </CardContent>

                  </Card>

                </motion.div>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
};

export default HowItWorks;