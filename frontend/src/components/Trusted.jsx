

const technologies = [
    " ⚛️React  " , " 🟢Node.js " , "  🐍Python  ",  " ☕Java",
"🐳Docker"    , "⚡JavaScript  " , " 🟦TypeScript "   ," 🐘C++,",
]
const Trusted = () => {
    return (
        <section  className=" py-12  ">
            <div className="max-w-6xl mx-auto px-6">
                <h2 className="text-center text-zinc-400 text-sm uppercase tracking-[0.3em]">
                    Support Your Favourite Technologies
                </h2>
                <div className="flex flex-wrap justify-center gap-3 mt-10 overflow-hidden">
                    {technologies.map((tech) => (
                        <div
                            key={tech}
                            className="px-6 py-3 rounded-full border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 transition duration-300 cursor-pointer"
                        >
                            {tech}
                        </div>

                    ))}

                </div>
            </div>
        </section>
    )
}

export default Trusted