import MarqueeImport from "react-fast-marquee";
import { motion } from "framer-motion";

const Marquee = MarqueeImport?.default ?? MarqueeImport;

import {
    Card,
    CardContent,
} from "@/components/ui/card";

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar";

import { Star } from "lucide-react";

const testimonials = [
    {
        name: "Alex Johnson",
        role: "Senior Frontend Developer",
        initials: "AJ",
        review:
            "CodeLensAI helped me catch security issues before production. It's become part of my daily workflow.",
    },
    {
        name: "Sarah Wilson",
        role: "Full Stack Engineer",
        initials: "SW",
        review:
            "The AI suggestions are incredibly accurate. My React code is now cleaner and easier to maintain.",
    },
    {
        name: "Michael Chen",
        role: "Backend Engineer",
        initials: "MC",
        review:
            "The performance recommendations are excellent. It feels like having another senior engineer reviewing my code.",
    },
    {
        name: "Emily Davis",
        role: "Software Architect",
        initials: "ED",
        review:
            "Beautiful interface and genuinely useful AI reviews. Highly recommended for modern teams.",
    },
    {
        name: "David Kim",
        role: "React Developer",
        initials: "DK",
        review:
            "I reduced review time significantly. The code suggestions are fast and practical.",
    },
    {
        name: "Olivia Brown",
        role: "Frontend Engineer",
        initials: "OB",
        review:
            "One of the best AI developer tools I've used. Clean UI and accurate recommendations.",
    },
];
const TestimonialCard = ({ item }) => (
    <Card className="w-95 bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-3xl hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-500/20 transition-all duration-300">

        <CardContent className="p-7">

            <div className="flex gap-1 mb-5">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                ))}
            </div>

            <p className="text-zinc-300 leading-8">
                "{item.review}"
            </p>

            <div className="flex items-center gap-4 mt-7">

                <Avatar className="h-12 w-12">

                    <AvatarFallback className="bg-linear-to-r from-cyan-500 to-blue-600 text-white">

                        {item.initials}

                    </AvatarFallback>

                </Avatar>

                <div>

                    <h3 className="font-semibold text-white">
                        {item.name}
                    </h3>

                    <p className="text-sm text-zinc-400">
                        {item.role}
                    </p>

                </div>

            </div>

        </CardContent>

    </Card>
);
const Testimonials = () => {
    return (
        <section className="relative py-28 overflow-hidden bg-black">

            {/* Glow */}

            <div className="absolute left-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />

            <div className="absolute right-0 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-purple-500/10 blur-[120px]" />

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: .7 }}
                className="text-center mb-16"
            >

                <p className="uppercase tracking-[0.3em] text-cyan-400 font-semibold">

                    Testimonials

                </p>

                <h2 className="mt-4 text-5xl font-bold text-white">

                    Loved by Developers

                </h2>

                <p className="mt-5 text-zinc-400 max-w-3xl mx-auto text-lg">

                    Thousands of developers trust CodeLensAI
                    to review, optimize and improve their code.

                </p>

            </motion.div>

            {/* First Row */}

            <Marquee
                speed={45}
                pauseOnHover
                gradient={false}
            >

                {testimonials.map((item) => (

                    <div
                        key={item.name}
                        className="mx-4"
                    >

                        <TestimonialCard item={item} />

                    </div>

                ))}

            </Marquee>

            {/* Second Row */}

           

        </section>
    );
};

export default Testimonials;