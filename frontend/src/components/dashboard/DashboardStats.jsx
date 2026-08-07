import { motion } from "framer-motion";
import {
  FileCode2,
  Zap,
  Crown,
  CalendarDays,
} from "lucide-react";

const stats = [
  {
    title: "Total Reviews",
    value: "124",
    icon: <FileCode2 size={28} />,
    color: "from-cyan-500 to-blue-600",
  },
  {
    title: "Reviews Today",
    value: "12",
    icon: <Zap size={28} />,
    color: "from-yellow-400 to-orange-500",
  },
  {
    title: "Current Plan",
    value: "Free",
    icon: <Crown size={28} />,
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "Member Since",
    value: "Aug 2026",
    icon: <CalendarDays size={28} />,
    color: "from-green-500 to-emerald-500",
  },
];

const DashboardStats = () => {
  return (
    <section>
      <h2 className="text-3xl font-bold text-white mb-8">
        Dashboard Overview
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -6,
              scale: 1.02,
            }}
            className="
              relative
              overflow-hidden
              rounded-2xl
              border
              border-zinc-800
              bg-[#111827]
              p-6
              shadow-lg
              transition-all
            "
          >
            <div
              className={`absolute top-0 left-0 h-1 w-full bg-linear-to-r ${item.color}`}
            />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-zinc-400 text-sm">
                  {item.title}
                </p>

                <h3 className="mt-3 text-3xl font-bold text-white">
                  {item.value}
                </h3>
              </div>

              <div
                className={`flex h-14 w-14 items-center justify-center rounded-xl bg-linear-to-r ${item.color}`}
              >
                {item.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default DashboardStats;