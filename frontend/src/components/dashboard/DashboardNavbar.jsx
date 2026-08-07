import { useEffect, useState } from "react";
import { LogOut } from "lucide-react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

const DashboardNavbar = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchUser();
    }, []);

    const fetchUser = async () => {
        try {
            const { data } = await api.get("/auth/me", {
                withCredentials: true,
            });

            setUser(data);
        } catch (err) {
            console.log(err);
        }
    };

    const handleLogout = async () => {
        try {
            await api.post(
                "/auth/logout",
                {},
                {
                    withCredentials: true,
                }
            );

            navigate("/login");
        } catch (err) {
            console.log(err);
        }
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/5 bg-[#09090B]/90 backdrop-blur-xl">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">

                {/* Logo */}
                {/* Logo */}
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">
                        <span className="text-white">Code</span>
                        <span
                            className="
        bg-gradient-to-r
        from-cyan-400
        via-sky-400
        to-blue-500
        bg-clip-text
        text-transparent
      "
                        >
                            LensAI
                        </span>
                    </h1>

                    <p className="mt-1 text-sm text-zinc-500">
                        Personal Dashboard
                    </p>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">

                    {/* User Card */}
                    <div className="flex items-center gap-3 rounded-2xl border border-white/5 bg-[#111113] px-4 py-2 transition-all duration-300 hover:border-white/10">

                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-white">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                        <div className="hidden sm:block">
                            <h3 className="text-sm font-medium text-white">
                                {user?.name}
                            </h3>

                            <p className="text-xs text-zinc-500">
                                {user?.email}
                            </p>
                        </div>

                    </div>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="
              flex items-center gap-2
              rounded-xl
              border border-white/5
              bg-[#111113]
              px-4
              py-2.5
              text-sm
              text-zinc-400
              transition-all
              duration-300
              hover:bg-zinc-800
              hover:text-white
            "
                    >
                        <LogOut size={18} />
                        <span className="hidden md:block">
                            Logout
                        </span>
                    </button>

                </div>
            </div>
        </header>
    );
};

export default DashboardNavbar;