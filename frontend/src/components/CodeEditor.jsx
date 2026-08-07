import { motion } from "framer-motion";
import { ShieldCheck, Bug, Sparkles } from "lucide-react";

const CodeEditor = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full max-w-xl"
        >
            {/* Floating Cards */}

            <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -top-6 -right-10 hidden lg:flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-zinc-900/80 backdrop-blur-md px-4 py-2"
            >
                <Bug className="w-4 h-4 text-red-400" />
                <div>
                    <p className="text-xs text-zinc-400">Bugs Fixed</p>
                    <p className="font-bold text-white">12</p>
                </div>
            </motion.div>

            <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="absolute -bottom-6 -right-8 hidden lg:flex items-center gap-2 rounded-xl border border-green-500/30 bg-zinc-900/80 backdrop-blur-md px-4 py-2"
            >
                <ShieldCheck className="w-4 h-4 text-green-400" />
                <div>
                    <p className="text-xs text-zinc-400">Security</p>
                    <p className="font-bold text-white">98%</p>
                </div>
            </motion.div>

            {/* Editor */}

            <div className="overflow-hidden rounded-2xl border border-zinc-700 bg-[#111827] shadow-2xl shadow-cyan-500/10">

                {/* Title Bar */}

                <div className="flex items-center justify-between border-b border-zinc-700 bg-zinc-900 px-4 py-3">

                    <div className="flex gap-2">
                        <div className="h-3 w-3 rounded-full bg-red-500"></div>
                        <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
                        <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    </div>

                    <span className="text-sm text-zinc-400">
                        review.js
                    </span>

                    <Sparkles className="w-4 h-4 text-cyan-400" />

                </div>

                {/* Code */}

                <div className="p-6 font-mono text-sm leading-7">

                    <p>
                        <span className="text-purple-400">function</span>{" "}
                        <span className="text-cyan-400">login</span>()
                        {" {"}
                    </p>

                    <p className="ml-6">
                        <span className="text-purple-400">if</span>
                        (
                        <span className="text-orange-400">
                            user.password == password
                        </span>
                        )
                        {" {"}
                    </p>

                    <p className="ml-12 text-green-400">
                        return true;
                    </p>

                    <p className="ml-6">{"}"}</p>

                    <p>{"}"}</p>

                    <div className="mt-8 rounded-xl border border-red-500/30 bg-red-500/10 p-4">

                        <p className="font-semibold text-red-400">
                            ❌ Warning
                        </p>

                        <p className="mt-2 text-zinc-300">
                            Use <span className="text-cyan-400">===</span> instead of{" "}
                            <span className="text-red-400">==</span>
                        </p>

                    </div>

                    <div className="mt-5 rounded-xl border border-green-500/30 bg-green-500/10 p-4">

                        <p className="font-semibold text-green-400">
                            ✔ AI Suggestion
                        </p>

                        <pre className="mt-2 text-cyan-300">
                            {`if(user.password === password){
    return true;
}`}
                        </pre>

                    </div>

                </div>
            </div>
        </motion.div>
    );
};

export default CodeEditor;