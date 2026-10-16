// No longer need PlayCircleIcon since we removed the contact/play buttons
import { motion } from "framer-motion";
// Note: PlayCircleIcon import removed
// motion is already imported above

export default function HeroSection() {

    return (
        <>
            <motion.div className="fixed inset-0 overflow-hidden -z-20 pointer-events-none"
                initial={{ opacity: 0.4 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
            >
                {/* Decorative blurred circles for the hero background. The purple accent remains. The former blue
                   circle has been replaced with orange, and the original orange has been promoted to our green
                   brand colour (#00bb31). */}
                <div className="absolute rounded-full top-80 left-2/5 -translate-x-1/2 size-130 bg-[#D10A8A] blur-[100px]" />
                {/* Orange replaces the previous blue circle on the right */}
                <div className="absolute rounded-full top-72 left-[60%] -translate-x-1/2 size-130 bg-[#F26A06] blur-[100px]" />
                {/* Green now occupies the former orange position */}
                <div className="absolute rounded-full top-0 left-1/2 -translate-x-1/2 size-130 bg-[#00bb31] blur-[100px]" />
            </motion.div>
            <motion.section className="flex flex-col items-center">
                {/* Organisation tagline */}
                <motion.div className="flex items-center gap-3 mt-32"
                    initial={{ y: -20, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <p className="text-sm md:text-base text-gray-200 text-center">From raw data to decisions you can present.</p>
                </motion.div>
                {/* Main headline emphasising the iMatriX brand */}
                <motion.h1
                    className="text-center text-5xl md:text-7xl mt-4 font-semibold tracking-tight max-w-3xl"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    i<span style={{ color: '#000000' }}>M</span>atriX
                </motion.h1>
                {/* Tagline beneath the main heading */}
                <motion.h2
                    className="text-center text-2xl md:text-4xl mt-2 font-medium tracking-tight max-w-3xl"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 240, damping: 70, mass: 1 }}
                >
                    Research. Intelligence. Impact.
                </motion.h2>
                {/* Supporting description explaining the platform */}
                <motion.p className="text-center text-gray-100 text-base md:text-lg max-w-md mt-6"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    Build live reports, slide decks and dashboards from your data, then share them with your team, in one place.
                </motion.p>

                {/* Single call-to-action directing users to the iMatriX product login */}
                <motion.div
                    className="mt-8"
                    initial={{ y: 50, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                >
                    <a
                        href="https://panel.imatrix.ir/login"
                        className="btn glass py-3 px-6 text-center"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        Log In
                    </a>
                    <a href="#products" className="btn py-3 px-6 text-center ml-3 hover:bg-white/10">
                        Explore
                    </a>
                </motion.div>
            </motion.section>
        </>
    );
}