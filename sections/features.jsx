import SectionTitle from "@/components/section-title";
import { BotIcon, BrainIcon, ZapIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useRef } from "react";

export default function Features() {
    const refs = useRef([]);

    const featuresData = [
        {
            icon: BrainIcon,
            title: "Market Modeling & ML Analytics",
            description:
                "Monitor market trends, build predictive models using machine learning and advanced statistics, and transform raw data into actionable intelligence.",
        },
        {
            icon: BotIcon,
            title: "AI Strategy & Decision Support",
            description:
                "Leverage artificial intelligence to analyze market conditions, interpret complex signals, and automatically recommend winning strategies.",
        },
        {
            icon: ZapIcon,
            title: "Real-Time Geospatial & Interactive Visuals",
            description:
                "Stream live market data onto geographic maps, interactive dashboards, and statistical charts for instant, visually-driven decisions.",
        },
    ];

    return (
        <section className="mt-32" id="whatwedo">
            <SectionTitle
                title="What we do"
                description="We build a powerful web application that delivers market monitoring, AI-driven market modeling, real-time geospatial visualizations, and interactive analytics to transform how you understand and act on market data."
            />

            {/* استفاده از Grid به جای flex-wrap برای کنترل بهتر ارتفاع پویا */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-6">
                {featuresData.map((feature, index) => (
                    <motion.div
                        key={index}
                        ref={(el) => (refs.current[index] = el)}
                        className="p-6 rounded-xl space-y-4 glass h-full hover:-translate-y-0.5 transition-all duration-300"
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: index * 0.15,
                            type: "spring",
                            stiffness: 320,
                            damping: 70,
                            mass: 1,
                        }}
                        onAnimationComplete={() => {
                            const card = refs.current[index];
                            if (card) {
                                card.classList.add("transition", "duration-300");
                            }
                        }}
                    >
                        <feature.icon className="size-8.5" />
                        <h3 className="text-base font-medium text-white">
                            {feature.title}
                        </h3>
                        {/* حذف line-clamp-2 برای نمایش کامل متن و ارتفاع پویا */}
                        <p className="text-gray-100 pb-2">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}