import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User, Mail, Save, Trash2 } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import api from "../../api/axios";
import { useNavigate } from "react-router-dom";

const ProfileCard = () => {
    const navigate = useNavigate();

    const [profile, setProfile] = useState({
        name: "",
        email: "",
    });

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const { data } = await api.get("/auth/me", {
                withCredentials: true,
            });

            setProfile({
                name: data.name,
                email: data.email,
            });
        } catch (err) {
            console.log(err);
        }
    };

    const handleChange = (e) => {
        setProfile({
            ...profile,
            [e.target.name]: e.target.value,
        });
    };

    const handleSave = async () => {
        try {
            const { data } = await api.put(
                "/auth/profile",
                profile,
                {
                    withCredentials: true,
                }
            );

            setProfile(data.user);

            alert("Profile updated successfully");
        } catch (err) {
            console.log(err);

            alert(
                err.response?.data?.message ||
                    "Failed to update profile"
            );
        }
    };

    const handleDelete = async () => {
        const confirmed = window.confirm(
            "This action cannot be undone.\n\nDelete your account?"
        );

        if (!confirmed) return;

        try {
            await api.delete("/auth/delete", {
                withCredentials: true,
            });

            alert("Account deleted successfully.");

            navigate("/", { replace: true });
        } catch (err) {
            console.log(err);

            alert("Failed to delete account.");
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="w-full"
        >
            <div
                className="
                    w-full
                    max-w-5xl
                    mx-auto
                    rounded-3xl
                    border
                    border-white/5
                    bg-[#111113]
                    p-5
                    sm:p-7
                    md:p-10
                    shadow-[0_25px_80px_rgba(0,0,0,.45)]
                "
            >
                {/* ================= AVATAR ================= */}

                <div className="flex flex-col items-center text-center">

                    <div
                        className="
                            flex
                            h-20
                            w-20
                            sm:h-24
                            sm:w-24
                            items-center
                            justify-center
                            rounded-full
                            bg-linear-to-br
                            from-violet-600
                            via-fuchsia-500
                            to-orange-400
                            text-2xl
                            sm:text-3xl
                            font-bold
                            text-white
                            shadow-lg
                            shadow-fuchsia-500/20
                            shrink-0
                        "
                    >
                        {profile.name
                            ?.split(" ")
                            .map((word) => word[0])
                            .join("")
                            .slice(0, 2)
                            .toUpperCase()}
                    </div>

                    <h2
                        className="
                            mt-4
                            sm:mt-5
                            max-w-full
                            break-words
                            text-xl
                            sm:text-2xl
                            font-semibold
                            text-white
                        "
                    >
                        {profile.name}
                    </h2>

                    <p
                        className="
                            mt-1
                            max-w-full
                            break-all
                            px-2
                            text-xs
                            sm:text-sm
                            text-zinc-500
                        "
                    >
                        {profile.email}
                    </p>
                </div>

                {/* ================= DIVIDER ================= */}

                <div className="my-6 sm:my-8 h-px bg-white/5" />

                {/* ================= TITLE ================= */}

                <h3
                    className="
                        mb-5
                        sm:mb-6
                        text-lg
                        sm:text-xl
                        font-semibold
                        text-white
                    "
                >
                    Personal Information
                </h3>

                {/* ================= NAME ================= */}

                <div className="mb-5">

                    <label
                        className="
                            mb-2
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-zinc-400
                        "
                    >
                        <User size={17} />
                        Full Name
                    </label>

                    <Input
                        name="name"
                        value={profile.name}
                        onChange={handleChange}
                        className="
                            h-11
                            sm:h-12
                            w-full
                            rounded-xl
                            border-white/5
                            bg-[#18181B]
                            px-3
                            sm:px-4
                            text-sm
                            sm:text-base
                            text-white
                            placeholder:text-zinc-500
                            focus-visible:ring-0
                            focus-visible:border-fuchsia-500/40
                        "
                    />
                </div>

                {/* ================= EMAIL ================= */}

                <div>

                    <label
                        className="
                            mb-2
                            flex
                            items-center
                            gap-2
                            text-sm
                            text-zinc-400
                        "
                    >
                        <Mail size={17} />
                        Email Address
                    </label>

                    <Input
                        name="email"
                        type="email"
                        value={profile.email}
                        onChange={handleChange}
                        className="
                            h-11
                            sm:h-12
                            w-full
                            rounded-xl
                            border-white/5
                            bg-[#18181B]
                            px-3
                            sm:px-4
                            text-sm
                            sm:text-base
                            text-white
                            placeholder:text-zinc-500
                            focus-visible:ring-0
                            focus-visible:border-fuchsia-500/40
                        "
                    />
                </div>

                {/* ================= BUTTONS ================= */}

                <div
                    className="
                        mt-6
                        sm:mt-8
                        flex
                        flex-col
                        gap-3
                        sm:flex-row
                        sm:items-center
                        sm:justify-between
                    "
                >

                    {/* Delete */}

                    <Button
                        onClick={handleDelete}
                        variant="outline"
                        className="
                            h-11
                            w-full
                            sm:w-auto
                            rounded-xl
                            border-red-500/20
                            bg-transparent
                            px-4
                            text-sm
                            text-red-400
                            hover:border-red-500/40
                            hover:bg-red-500/10
                            hover:text-red-300
                        "
                    >
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete Account
                    </Button>

                    {/* Save */}

                    <Button
                        onClick={handleSave}
                        className="
                            h-11
                            w-full
                            sm:w-auto
                            rounded-xl
                            bg-linear-to-r
                            from-violet-600
                            via-fuchsia-500
                            to-orange-400
                            px-6
                            text-sm
                            font-medium
                            text-white
                            transition-all
                            duration-300
                            hover:scale-[1.02]
                            hover:shadow-[0_0_30px_rgba(168,85,247,.35)]
                        "
                    >
                        <Save className="mr-2 h-4 w-4" />
                        Save Changes
                    </Button>

                </div>
            </div>
        </motion.div>
    );
};

export default ProfileCard;