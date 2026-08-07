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
    icon: <FileCode2 size={22} />,
  },
  {
    title: "Reviews Today",
    value: "12",
    icon: <Zap size={22} />,
  },
  {
    title: "Current Plan",
    value: "Free",
    icon: <Crown size={22} />,
  },
  {
    title: "Member Since",
    value: "Aug 2026",
    icon: <CalendarDays size={22} />,
  },
];

const DashboardStats = () => {
  return (
    <section className="mb-12">

      <div className="mb-10">
        <h2 className="text-3xl font-semibold tracking-tight text-white">
          Dashboard Overview
        </h2>

        <p className="mt-2 text-zinc-500">
          Your CodeLensAI activity at a glance.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

        {stats.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
            }}
            whileHover={{
              y: -5,
            }}
            className="
              group
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/5
              bg-[#111113]
              p-6
              transition-all
              duration-300
              hover:border-zinc-700
              hover:shadow-[0_10px_50px_rgba(0,0,0,.35)]
            "
          >

            {/* Premium Gradient Line */}

            <div className="
              absolute
              left-0
              top-0
              h-0.75
              w-full
              bg-linear-to-r
              from-violet-600
              via-fuchsia-500
              to-orange-400
            " />

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm text-zinc-500">
                  {item.title}
                </p>

                <h3 className="mt-4 text-4xl font-semibold text-white tracking-tight">
                  {item.value}
                </h3>

              </div>

              <div
                className="
                  flex
                  h-12
                  w-12
                  items-center
                  justify-center
                  rounded-2xl
                  bg-linear-to-br
                  from-violet-600
                  via-fuchsia-500
                  to-orange-400
                  text-white
                  shadow-lg
                  shadow-fuchsia-500/20
                  transition-transform
                  duration-300
                  group-hover:rotate-6
                  group-hover:scale-105
                "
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