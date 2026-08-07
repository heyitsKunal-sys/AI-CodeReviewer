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
    <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-[#030712]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <div>
          <h1 className="text-2xl font-bold">
            Code<span className="text-cyan-400">LensAI</span>
          </h1>
          <p className="text-xs text-zinc-400">
            Personal Dashboard
          </p>
        </div>

        {/* User */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900 px-4 py-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-cyan-500 font-bold text-black">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <div className="hidden sm:block">
              <h3 className="font-semibold">
                {user?.name}
              </h3>
              <p className="text-xs text-zinc-400">
                {user?.email}
              </p>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-2 text-red-400 transition hover:bg-red-500 hover:text-white"
          >
            <LogOut size={18} />
            <span className="hidden md:block">Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default DashboardNavbar;