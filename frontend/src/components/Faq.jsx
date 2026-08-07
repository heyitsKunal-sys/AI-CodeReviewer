import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is CodeLensAI?",
    answer:
      "CodeLensAI is an AI-powered code review platform that analyzes your code for bugs, security vulnerabilities, performance bottlenecks, and best practices in seconds.",
  },
  {
    question: "Which programming languages are supported?",
    answer:
      "Currently CodeLensAI supports JavaScript, TypeScript, Python, Java, and C++. More languages will be added in future updates.",
  },
  {
    question: "Is my code stored on your servers?",
    answer:
      "No. Your code is processed only to generate AI feedback. We don't permanently store your code or share it with third parties.",
  },
  {
    question: "Can I use CodeLensAI for free?",
    answer:
      "Yes. The Free plan lets you review a limited number of code snippets each day. Upgrade to Pro for unlimited AI reviews and advanced features.",
  },
  {
    question: "Which AI model powers CodeLensAI?",
    answer:
      "CodeLensAI uses Google's Gemini AI to provide fast, intelligent, and context-aware code reviews with detailed explanations.",
  },
  {
    question: "Will more features be added?",
    answer:
      "Yes. Upcoming features include PDF export, review history, team workspaces, GitHub integration, and collaborative code reviews.",
  },
];

const FAQ = () => {
  return (
    <section className="relative overflow-hidden bg-black py-24 sm:py-28">

      {/* Background Glow */}

      <div className="absolute left-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-4xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-300">
            Frequently Asked Questions
          </span>

          <h2 className="mt-8 text-4xl font-bold text-white md:text-5xl">
            Everything You Need to Know
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-zinc-400 md:text-lg">
            Have questions? Here are the most common ones developers ask before
            getting started with CodeLensAI.
          </p>
        </motion.div>

        {/* Accordion */}

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-14 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl p-3 md:p-6"
        >
          <Accordion type="single" collapsible="true" className="w-full">

            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="border-b border-zinc-800 last:border-none"
              >
                <AccordionTrigger className="text-left text-base font-semibold text-white hover:text-cyan-400 transition-colors md:text-lg">
                  {faq.question}
                </AccordionTrigger>

                <AccordionContent className="pb-5 text-zinc-400 leading-7">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}

          </Accordion>
        </motion.div>

      </div>
    </section>
  );
};

export default FAQ;