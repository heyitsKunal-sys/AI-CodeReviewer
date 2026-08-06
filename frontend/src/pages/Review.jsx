import { useState, useEffect, useRef } from "react";
import api from "../api/axios";

import Editor from "@monaco-editor/react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";

const Review = () => {
    const [code, setCode] = useState("// Paste your code here...");
    const [language, setLanguage] = useState("javascript");
    const [review, setReview] = useState(`Your AI review will appear here.`);
    const editorRef = useRef(null);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (editorRef.current) {
                editorRef.current.focus();
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, []);

    const handleReview = async () => {
        try {
            const response = await api.post("/ai/get-response", {
                prompt: code,
            });

            setReview(response.data?.response || response.data || "No review returned.");
        } catch (error) {
            console.error("Review Error:", error);

            if (error.response) {
                console.log("Status:", error.response.status);
                console.log("Data:", error.response.data);
            }

            setReview("❌ Failed to get AI response.");
        }
    };
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full border-b border-zinc-800 bg-black/90 backdrop-blur-md z-50">
                <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Code<span className="text-blue-500">LensAI</span>
                    </h1>

                    <div className="flex items-center gap-3">
                        <span className="hidden sm:block text-zinc-400">
                            My Account
                        </span>

                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold">
                            G
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main className="pt-24 px-6">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-5xl font-bold">
                        Welcome to CodeLensAI
                    </h2>

                    <p className="mt-3 text-lg text-zinc-400">
                        Paste your code below and let AI review it for bugs,
                        performance, security issues, and best practices.
                    </p>

                    <div className="mt-5 min-h-125 rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
                        <p className="mt-10 text-center text-zinc-500">
                            🚀 Build your AI Code Reviewer dashboard here.
                        </p>
                        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 h-[75vh]">

                            {/* Left Panel */}
                            <div className="border border-zinc-800 rounded-2xl bg-zinc-950 overflow-hidden flex flex-col">

                                <div className="flex items-center justify-between p-4 border-b border-zinc-800">
                                    <select
                                        value={language}
                                        onChange={(e) => setLanguage(e.target.value)}
                                        className="bg-zinc-900 border border-zinc-700 rounded-lg px-3 py-2 outline-none"
                                    >
                                        <option value="javascript">JavaScript</option>
                                        <option value="python">Python</option>
                                        <option value="java">Java</option>
                                        <option value="cpp">C++</option>
                                    </select>

                                    <button
                                        onClick={() => {
                                            console.log("Button clicked");
                                            handleReview();
                                        }}
                                        className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition"
                                    >
                                        Review Code
                                    </button>
                                </div>

                                <Editor
                                    height="100%"
                                    language={language}
                                    theme="vs-dark"
                                    value={code}
                                    onMount={(editor) => {
                                        editorRef.current = editor;
                                    }}
                                    onChange={(value) => setCode(value || "")}
                                    options={{
                                        fontSize: 15,
                                        minimap: { enabled: false },
                                        scrollBeyondLastLine: false,
                                        automaticLayout: true,
                                        wordWrap: "on",
                                    }}
                                />
                            </div>

                            {/* Right Panel */}
                            <div className="border border-zinc-800 rounded-2xl bg-zinc-950 overflow-hidden">

                                <div className="border-b border-zinc-800 p-4 font-semibold text-lg">
                                    AI Review
                                </div>

                                <div className="h-full overflow-auto p-5">
                                    <SyntaxHighlighter
                                        language={language}
                                        style={oneDark}
                                        customStyle={{
                                            background: "transparent",
                                            fontSize: "15px",
                                        }}
                                    >
                                        {review}
                                    </SyntaxHighlighter>
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Review;