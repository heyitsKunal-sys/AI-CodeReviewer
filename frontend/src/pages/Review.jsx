import { UserButton } from "@clerk/react";

const Review = () => {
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

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            />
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

          <div className="mt-10 min-h-125 rounded-3xl border border-zinc-800 bg-zinc-950 p-8">
            <p className="mt-52 text-center text-zinc-500">
              🚀 Build your AI Code Reviewer dashboard here.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Review;