import { useState, useEffect, useRef } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import Editor from "@monaco-editor/react";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import { Button } from "@/components/ui/button";
import Footer from "@/components/Footer";

const Review = () => {
    const [code, setCode] = useState("// Paste your code here...");
    const [language, setLanguage] = useState("javascript");
    const [fileName, setFileName] = useState("");
    const [review, setReview] = useState(`Your AI review will appear here.`);
    const [loading, setLoading] = useState(false);
    const editorRef = useRef(null);
    const navigate = useNavigate();

    const [showProfile, setShowProfile] = useState(false);
    const [editProfile, setEditProfile] = useState(false);

    const [editName, setEditName] = useState("");

    const [editEmail, setEditEmail] = useState("");
    const [user, setUser] = useState({
        name: "",
        email: "",
    });


    useEffect(() => {
        const getUser = async () => {
            try {
                const res = await axios.get(
                    "http://localhost:3000/auth/me",
                    {
                        withCredentials: true,
                    }
                );

                setUser(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        getUser();
    }, []);

    useEffect(() => {
        const timeout = setTimeout(() => {
            if (editorRef.current) {
                editorRef.current.focus();
            }
        }, 300);

        return () => clearTimeout(timeout);
    }, []);

    const fetchProfile = async () => {
        try {
            const { data } = await api.get("/auth/profile", {
                withCredentials: true,
            });

            setUser(data.user);
        } catch (err) {
            console.log(err);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleReview = async () => {
        if (!code.trim()) {
            setReview("Please enter some code first.");
            return;
        }

        try {
            setLoading(true);

            const { data } = await api.post("/ai/get-response", {
                prompt: code,
            });

            const aiReview = data.response || "No review returned";

            setReview(aiReview);

            // Save review to MongoDB
            await api.post(
                "/api/reviews/save",
                {
                    title: fileName.trim() || `Review ${new Date().toLocaleString()}`,
                    language,
                    originalCode: code,
                    aiReview,
                },
                {
                    withCredentials: true,
                }
            );
        } catch (error) {
            console.error(error);

            setReview(
                error.response?.data?.message ||
                "❌ Failed to get AI response."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleSaveProfile = async () => {
        try {
            const { data } = await api.put("/auth/profile", {
                name: editName,
                email: editEmail,
            }, {
                withCredentials: true,
            });

            setUser(data.user);

            setEditProfile(false);

            alert("Profile updated successfully");

        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message || "Failed to update profile"
            );
        }
    };
    const handleLogout = async () => {
        try {
            await api.post("/auth/logout", {}, {
                withCredentials: true,
            });

            alert("Logged out successfully");

            navigate("/login");
        } catch (error) {
            console.error(error);
            alert("Logout failed");
        }

    };
    return (
        <div className="min-h-screen bg-black text-white">
            {/* Navbar */}
            <nav className="fixed top-0 left-0 w-full bg-black/50 backdrop-blur-xl border-b border-white/10 z-50">
                <div className="max-w-7xl mx-auto h-16 px-6 flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                        Code<span className="text-blue-500">LensAI</span>
                    </h1>

                    <div className="flex items-center gap-4">
                        <Button
                            onClick={handleLogout}
                            className="bg-linear-to-r from-blue-900 via-blue-500 to-purple-900
                                   hover:scale-105 hover:shadow-[0_0_30px_rgba(59,130,246,0.6)]
                                    transition-all duration-300 rounded-lg font-semibold"
                        >
                            Logout
                        </Button>
                        <Button
                            onClick={() => navigate("/dashboard")}
                            className="rounded-full bg-linear-to-r from-cyan-500 to-blue-600 text-white hover:scale-105 transition-all"
                        >
                            Dashboard
                        </Button>

                        <div className="relative">
                            <div
                                onClick={() => setShowProfile(!showProfile)}
                                className="w-10 h-10 rounded-full bg-purple-900 flex items-center justify-center text-white font-bold cursor-pointer hover:bg-purple-700"
                            >
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>

                            {showProfile && (
                                <div className="absolute right-0 mt-3 w-72 bg-zinc-900 border border-zinc-700 rounded-xl shadow-xl p-5 z-50">

                                    <div className="flex justify-center mb-4">
                                        <div className="w-16 h-16 rounded-full bg-purple-900 flex items-center justify-center text-2xl font-bold">
                                            {user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                    </div>

                                    <h2 className="text-center font-semibold text-lg">
                                        {user?.name}
                                    </h2>

                                    <p className="text-center text-zinc-400 text-sm mb-5">
                                        {user?.email}
                                    </p>

                                    <Button
                                        onClick={() => {
                                            setEditName(user.name);
                                            setEditEmail(user.email);
                                            setEditProfile(true);
                                        }}
                                        className="w-full bg-purple-900 hover:bg-purple-700 rounded-lg py-2"
                                    >
                                        Edit Profile
                                    </Button>
                                </div>
                            )}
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
                                <div className="p-4 border-b border-zinc-800">
                                    <label className="block text-sm font-medium text-zinc-300 mb-2">
                                        File Name
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Example: Navbar.jsx"
                                        value={fileName}
                                        onChange={(e) => setFileName(e.target.value)}
                                        className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-4 py-3 text-white outline-none focus:border-cyan-500"
                                    />
                                </div>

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
                                        onClick={handleReview}
                                        disabled={loading}
                                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-zinc-700 px-5 py-2 rounded-lg transition"
                                    >
                                        {loading ? "Reviewing..." : "Review Code"}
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
                                        language="markdown"
                                        style={oneDark}
                                        wrapLongLines={true}
                                        customStyle={{
                                            background: "transparent",
                                            fontSize: "15px",
                                            margin: 0,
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
            {
                editProfile && (
                    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">

                        <div className="bg-zinc-900 w-100 rounded-xl p-6">

                            <h2 className="text-2xl font-bold mb-5">
                                Edit Profile
                            </h2>

                            <input
                                type="text"
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="w-full p-3 mb-4 rounded-lg bg-zinc-800 outline-none"
                                placeholder="Name"
                            />

                            <input
                                type="email"
                                value={editEmail}
                                onChange={(e) => setEditEmail(e.target.value)}
                                className="w-full p-3 mb-6 rounded-lg bg-zinc-800 outline-none"
                                placeholder="Email"
                            />

                            <div className="flex justify-end gap-3">

                                <Button
                                    onClick={() => setEditProfile(false)}
                                    className="px-5 py-2 rounded-lg bg-zinc-900"
                                >
                                    Cancel
                                </Button>

                                <Button
                                    onClick={handleSaveProfile}
                                    className="px-5 py-2 rounded-lg bg-purple-900 hover:bg-purple-700"
                                >
                                    Save
                                </Button>

                            </div>

                        </div>

                    </div>
                )
            }
            <Footer />
        </div>
    );
};

export default Review;