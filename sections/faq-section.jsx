import SectionTitle from '@/components/section-title';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { motion } from "framer-motion";

export default function FaqSection() {
    const [isOpen, setIsOpen] = useState(false);
    // Frequently asked questions about the iMatriX platform. Feel free to add or adjust entries.
    const data = [
        {
            question: 'What is iMatriX?',
            answer: 'iMatriX is an integrated operations and analytics platform that unifies market research execution, quality control, analytics and reporting into a single window.',
        },
        {
            question: 'How is iMatriX different from generic data platforms?',
            answer: 'iMatriX is purpose‑built for market research workflows. It combines field data collection, data engineering, AI-driven analytics and map‑centric dashboards in one ecosystem.',
        },
        {
            question: 'Can iMatriX be customized for my project?',
            answer: 'Yes. Our team tailors workflows, analytics pipelines and reporting layers to each client’s business question and project scope.',
        },
        {
            question: 'How secure is my data?',
            answer: 'Data governance and security are core to iMatriX. All collected information is stored in traceable databases with strict access control.',
        },
        {
            question: 'How do I start working with you?',
            answer: 'Simply get in touch via the contact section. We will discuss your research objectives and design a solution that meets your needs.',
        },
        {
            question: 'Who are the people behind iMatriX?',
            answer: 'The core team brings a blend of statistics, engineering and market research expertise:\n\n• Hosein Nematolahi – project owner and planner; specialist in market research and dashboard design.\n• Amir Mohammad Khakbaz – executive & AI lead; statistics student and ML specialist focused on geo‑based dashboards.\n• Somayye Adine – developer; mathematical statistics student and ML/software specialist.\n• Saber Sadeghi Sefat – database & reporting specialist; computer engineer focusing on database design and SQL‑based reporting.',
        },
    ];

    return (
        <section id='faq' className='mt-32'>
            <SectionTitle title="Frequently Asked Questions" description="Answers to common questions about iMatriX and our services." />
            <div className='mx-auto mt-12 space-y-4 w-full max-w-xl'>
                {data.map((item, index) => (
                    <motion.div key={index} className='flex flex-col glass rounded-md'
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: `${index * 0.15}`, type: "spring", stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <h3 className='flex cursor-pointer hover:bg-white/10 transition items-start justify-between gap-4 p-4 font-medium' onClick={() => setIsOpen(isOpen === index ? null : index)}>
                            {item.question}
                            <ChevronDownIcon className={`size-5 transition-all shrink-0 duration-400 ${isOpen === index ? 'rotate-180' : ''}`} />
                        </h3>
                        <p className={`px-4 text-sm/6 transition-all duration-400 overflow-hidden ${isOpen === index ? 'pt-2 pb-4 max-h-80' : 'max-h-0'}`}>{item.answer}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}