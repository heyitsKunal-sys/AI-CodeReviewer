import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, Camera, Save } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";

const ProfileCard = () => {
  const [profile, setProfile] = useState({
    name: "Kunal Bhardwaj",
    email: "kunal@example.com",
  });

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    // API call will come here later
    alert("Profile Updated Successfully");
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        mt-12
        rounded-3xl
        border
        border-zinc-800
        bg-[#111827]
        p-8
      "
    >
      <div className="flex flex-col lg:flex-row gap-10 items-center lg:items-start">
        {/* Avatar */}

        <div className="flex flex-col items-center">
          <div className="relative">
            <img
              src="https://ui-avatars.com/api/?name=Kunal+Bhardwaj&background=0891b2&color=fff&size=256"
              alt="profile"
              className="w-36 h-36 rounded-full object-cover border-4 border-zinc-500"
            />

            <Button
              className="
                absolute
                bottom-1
                right-1
                p-2
                rounded-full
                bg-zinc-400
                hover:bg-zinc-600
                transition
              "
            >
              <Camera size={18} />
            </Button>
          </div>

          <p className="mt-5 text-zinc-600 text-sm">
            Upload Profile Picture
          </p>
        </div>

        {/* Form */}

        <div className="flex-1 space-y-6 w-full">
          <h2 className="text-3xl font-bold">
            My Profile
          </h2>

          <div className="space-y-2">
            <label className="text-zinc-400 flex items-center gap-2">
              <User size={18} />
              Full Name
            </label>

            <Input
              name="name"
              value={profile.name}
              onChange={handleChange}
              className="h-12"
            />
          </div>

          <div className="space-y-2">
            <label className="text-zinc-400 flex items-center gap-2">
              <Mail size={18} />
              Email Address
            </label>

            <Input
              name="email"
              value={profile.email}
              onChange={handleChange}
              className="h-12"
            />
          </div>

          <Button
            onClick={handleSave}
            className="
              mt-4
              w-full
              lg:w-fit
              bg-cyan-500
              hover:bg-cyan-600
            "
          >
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        </div>
      </div>
    </motion.section>
  );
};

export default ProfileCard;