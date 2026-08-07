import { motion } from "framer-motion";
import {
    Check,
    Sparkles,
    Rocket,
    Building2,
} from "lucide-react";
import { Button } from "./ui/button";

const plans = [
    {
        name: "Free",
        price: "₹0",
        period: "/month",
        description: "Perfect for students and personal learning.",
        icon: Sparkles,
        popular: false,
        button: "Get Started",
        gradient: "from-violet-500 via-fuchsia-500 to-pink-500",
        features: [
            "20 AI Reviews / day",
            "Code Review",
            "Review History",
            "Dashboard",
            "Download Reports",
            "Community Support",
        ],
    },

    {
        name: "Pro",
        price: "₹299",
        period: "/month",
        description: "Built for developers who review code daily.",
        icon: Rocket,
        popular: true,
        button: "Upgrade Now",
        gradient: "from-cyan-400 via-sky-500 to-indigo-500",
        features: [
            "Unlimited AI Reviews",
            "Priority AI Processing",
            "Advanced Suggestions",
            "Export PDF",
            "Analytics Dashboard",
            "Email Support",
        ],
    },

    {
        name: "Team",
        price: "₹999",
        period: "/month",
        description: "Designed for startups and development teams.",
        icon: Building2,
        popular: false,
        button: "Contact Sales",
        gradient: "from-orange-400 via-amber-500 to-yellow-500",
        features: [
            "Everything in Pro",
            "Shared Workspace",
            "Team Members",
            "Team Analytics",
            "Priority Support",
            "Admin Controls",
        ],
    },
];

export default function Pricing() {
    return (
        <section className="relative overflow-hidden bg-[#09090B] py-28">

            <div className="absolute inset-0">

                <div className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-fuchsia-600/10 blur-[130px]" />

                <div className="absolute right-20 bottom-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[140px]" />

            </div>

            <div className="relative mx-auto max-w-7xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 35 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: .7 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >

                    <span
                        className="
            rounded-full
            border
            border-white/10
            bg-white/5
            px-5
            py-2
            text-xs
            tracking-[0.25em]
            uppercase
            text-zinc-400
          "
                    >
                        Pricing
                    </span>

                    <h2
                        className="
            mt-8
            text-4xl
            font-bold
            tracking-tight
            text-white
            md:text-5xl
          "
                    >
                        Choose the{" "}
                        <span
                            className="
              bg-linear-to-r
              from-cyan-400
              via-sky-400
              to-indigo-500
              bg-clip-text
              text-transparent
            "
                        >
                            perfect plan
                        </span>
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-zinc-400">
                        Start free and upgrade only when you need more
                        AI power.
                    </p>

                </motion.div>

                <div className="grid gap-8 lg:grid-cols-3">
                    {plans.map((plan, index) => {
                        const Icon = plan.icon;

                        return (
                            <motion.div
                                key={plan.name}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.6,
                                    delay: index * 0.15,
                                }}
                                viewport={{ once: true }}
                                whileHover={{
                                    y: -10,
                                    transition: {
                                        duration: 0.25,
                                    },
                                }}
                                className={`relative overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-300
                                   ${plan.popular
                                        ? "border-cyan-400/40 bg-white/6 shadow-[0_0_40px_rgba(34,211,238,.08)]"
                                        : "border-white/10 bg-white/3"
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute right-6 top-6 rounded-full bg-linear-to-r from-cyan-400 to-indigo-500 px-4 py-1 text-xs font-semibold text-white shadow-lg">
                                        MOST POPULAR
                                    </div>
                                )}

                                <div className="p-8">

                                    <div
                                        className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-linear-to-r ${plan.gradient}`}
                                    >
                                        <Icon className="h-8 w-8 text-white" />
                                    </div>

                                    <h3 className="text-2xl font-semibold text-white">
                                        {plan.name}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-zinc-400">
                                        {plan.description}
                                    </p>

                                    <div className="mt-8 flex items-end gap-2">

                                        <span
                                            className={`bg-linear-to-r ${plan.gradient} bg-clip-text text-5xl font-bold text-transparent`}
                                        >
                                            {plan.price}
                                        </span>

                                        <span className="pb-2 text-zinc-500">
                                            {plan.period}
                                        </span>

                                    </div>

                                    <Button
                                        className={`mt-10 w-full rounded-2xl bg-linear-to-r ${plan.gradient} py-3.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:scale-[1.02]`}
                                    >
                                        {plan.button}
                                    </Button>

                                    <div className="my-8 h-px bg-white/10" />

                                    <div className="space-y-5">

                                        {plan.features.map((feature) => (
                                            <div
                                                key={feature}
                                                className="flex items-center gap-3"
                                            >
                                                <div
                                                    className={`flex h-6 w-6 items-center justify-center rounded-full bg-linear-to-r ${plan.gradient}`}
                                                >
                                                    <Check className="h-3.5 w-3.5 text-white" />
                                                </div>

                                                <span className="text-sm text-zinc-300">
                                                    {feature}
                                                </span>
                                            </div>
                                        ))}

                                    </div>

                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
                className="
            mt-24
            overflow-hidden
            rounded-[32px]
            border
            border-white/10
            bg-linear-to-br
            from-white/5
            via-white/3
            to-transparent
            p-10
            text-center
            backdrop-blur-xl
          "
            >
                <span
                    className="
              inline-flex
              rounded-full
              border
              border-white/10
              bg-white/5
              px-4
              py-2
              text-xs
              uppercase
              tracking-[0.25em]
              text-zinc-400
            "
                >
                    Need something custom?
                </span>

                <h3 className="mt-6 text-3xl font-bold text-white md:text-4xl">
                    Let's build something
                    <span className="bg-linear-to-r from-cyan-400 via-sky-400 to-indigo-500 bg-clip-text text-transparent">
                        {" "}
                        together
                    </span>
                </h3>

                <p className="mx-auto mt-5 max-w-2xl text-zinc-400 leading-8">
                    Need enterprise pricing, dedicated support, or custom AI
                    integrations? We'd love to discuss a solution tailored for your
                    team.
                </p>

                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button
                        className="
                rounded-2xl
                bg-linear-to-r
                from-cyan-500
                via-sky-500
                to-indigo-600
                px-8
                py-3.5
                font-medium
                text-white
                shadow-lg
                transition
                duration-300
                hover:scale-105
              "
                    >
                        Contact Sales
                    </Button>

                    <Button
                        className="
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-8
                py-3.5
                font-medium
                text-zinc-300
                transition
                duration-300
                hover:bg-white/10
                hover:text-white
              "
                    >
                        Compare Plans
                    </Button>
                </div>
            </motion.div>
        </section >
    );
}
