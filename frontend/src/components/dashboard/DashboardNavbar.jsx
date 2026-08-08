import { useEffect, useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";
import ProfileCard from "./ProfileCard";
import { Dialog, DialogContent } from "../ui/dialog";
import { Button } from "../ui/button";

const DashboardNavbar = () => {
    const [openProfile, setOpenProfile] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);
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

            <div className="mx-auto flex min-h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">

                {/* Logo */}
                <div className="min-w-0">
                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        <span className="text-white">Code</span>

                        <span
                            className="
                                bg-linear-to-r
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

                    <p className="mt-1 hidden text-xs text-zinc-500 sm:block sm:text-sm">
                        Personal Dashboard
                    </p>
                </div>

                {/* ================= DESKTOP RIGHT SECTION ================= */}
                <div className="hidden items-center gap-4 md:flex">

                    {/* User Card */}
                    <Button
                        onClick={() => setOpenProfile(true)}
                        className="
                            flex items-center gap-3
                            rounded-2xl
                            border border-white/5
                            bg-[#111113]
                            px-4 py-2
                            transition-all duration-300
                            hover:border-white/10
                            hover:bg-[#18181B]
                        "
                    >
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-white">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>

                        <div className="text-left">
                            <h3 className="text-sm font-medium text-white">
                                {user?.name}
                            </h3>

                            <p className="text-xs text-zinc-500">
                                {user?.email}
                            </p>
                        </div>
                    </Button>

                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="
                            flex items-center gap-2
                            rounded-xl
                            border border-white/5
                            bg-[#111113]
                            px-4 py-2.5
                            text-sm text-zinc-400
                            transition-all duration-300
                            hover:bg-zinc-800
                            hover:text-white
                        "
                    >
                        <LogOut size={18} />

                        <span>
                            Logout
                        </span>
                    </button>
                </div>

                {/* ================= MOBILE SECTION ================= */}
                <div className="flex items-center gap-2 md:hidden">

                    {/* Mobile Avatar */}
                    <Button
                        onClick={() => setOpenProfile(true)}
                        className="
                            flex h-10 w-10 items-center justify-center
                            rounded-full
                            border border-white/5
                            bg-[#111113]
                            p-0
                            hover:bg-[#18181B]
                        "
                    >
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-white">
                            {user?.name?.charAt(0).toUpperCase()}
                        </div>
                    </Button>

                    {/* Hamburger */}
                    <button
                        onClick={() => setMobileMenu(!mobileMenu)}
                        className="
                            flex h-10 w-10 items-center justify-center
                            rounded-xl
                            border border-white/5
                            bg-[#111113]
                            text-zinc-400
                            transition-all
                            hover:bg-zinc-800
                            hover:text-white
                        "
                        aria-label="Toggle menu"
                    >
                        {mobileMenu ? (
                            <X size={22} />
                        ) : (
                            <Menu size={22} />
                        )}
                    </button>
                </div>
            </div>

            {/* ================= MOBILE MENU ================= */}
            {mobileMenu && (
                <div className="border-t border-white/5 bg-[#09090B] px-4 py-4 md:hidden">

                    <div className="rounded-2xl border border-white/5 bg-[#111113] p-4">

                        {/* User Information */}
                        <div className="flex items-center gap-3">

                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zinc-800 text-sm font-semibold text-white">
                                {user?.name?.charAt(0).toUpperCase()}
                            </div>

                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-medium text-white">
                                    {user?.name}
                                </h3>

                                <p className="truncate text-xs text-zinc-500">
                                    {user?.email}
                                </p>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="my-4 h-px bg-white/5" />

                        {/* Profile */}
                        <button
                            onClick={() => {
                                setOpenProfile(true);
                                setMobileMenu(false);
                            }}
                            className="
                                mb-2
                                w-full
                                rounded-xl
                                border border-white/5
                                bg-[#18181B]
                                px-4 py-3
                                text-left
                                text-sm
                                text-zinc-300
                                transition
                                hover:bg-zinc-800
                                hover:text-white
                            "
                        >
                            View Profile
                        </button>

                        {/* Logout */}
                        <button
                            onClick={() => {
                                setMobileMenu(false);
                                handleLogout();
                            }}
                            className="
                                flex
                                w-full
                                items-center
                                justify-center
                                gap-2
                                rounded-xl
                                border border-white/5
                                bg-[#18181B]
                                px-4 py-3
                                text-sm
                                text-zinc-400
                                transition
                                hover:bg-zinc-800
                                hover:text-white
                            "
                        >
                            <LogOut size={18} />
                            Logout
                        </button>
                    </div>
                </div>
            )}

            {/* ================= PROFILE DIALOG ================= */}
            <Dialog
                open={openProfile}
                onOpenChange={setOpenProfile}
            >
                <DialogContent
                    className="
                        max-w-5xl!
                        w-[calc(100%-2rem)]
                        sm:w-xl
                        border
                        border-white/10
                        bg-[#09090B]
                        p-0
                        rounded-3xl
                        overflow-hidden
                    "
                >
                    <ProfileCard />
                </DialogContent>
            </Dialog>

        </header>
    );
};

export default DashboardNavbar;