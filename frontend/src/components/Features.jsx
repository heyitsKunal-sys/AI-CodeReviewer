import {
  Bug,
  ShieldCheck,
  Zap,
  Code2,
  FileCode2,
  Brain,
} from "lucide-react";

const features = [
  {
    icon: <Bug size={28} />,
    title: "Bug Detection",
    description:
      "Instantly identify syntax errors, logical bugs, and potential runtime issues.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Security Review",
    description:
      "Detect common vulnerabilities and receive secure coding recommendations.",
  },
  {
    icon: <Zap size={28} />,
    title: "Performance Optimization",
    description:
      "Improve execution speed, memory usage, and overall code efficiency.",
  },
  {
    icon: <Code2 size={28} />,
    title: "Clean Code Suggestions",
    description:
      "Get recommendations to improve readability, maintainability, and structure.",
  },
  {
    icon: <FileCode2 size={28} />,
    title: "Multi-Language Support",
    description:
      "Review JavaScript, TypeScript, Python, Java, C++, and more.",
  },
  {
    icon: <Brain size={28} />,
    title: "AI Explanations",
    description:
      "Understand every suggestion with detailed explanations and best practices.",
  },
];

const Features = () => {
  return (
    <section id="features" className="  py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center">
          Everything You Need
        </h2>

        <p className="text-zinc-400 text-center mt-5 max-w-2xl mx-auto">
          Powerful AI features that help you write cleaner, faster,
          and more secure code.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {features.map((feature) => (
            <div
              key={feature.title}
              className="border border-zinc-800 rounded-3xl p-8 bg-zinc-900/40 hover:border-zinc-600 transition duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-zinc-800 flex items-center justify-center mb-6">
                {feature.icon}
              </div>

              <h3 className="text-2xl font-semibold mb-3">
                {feature.title}
              </h3>

              <p className="text-zinc-400">
                {feature.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Features;