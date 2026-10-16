import SectionTitle from '@/components/section-title';
import { ChevronDownIcon } from 'lucide-react';
import { useState } from 'react';
import { motion } from "framer-motion";

export default function FaqSection() {
    const [isOpen, setIsOpen] = useState(false);
    // Frequently asked questions about the iMatriX platform. Feel free to add or adjust entries.
    const data = [
        { question: 'What is iMatriX?', answer: 'iMatriX is one place to work with your data: build live dashboards, spreadsheet reports and slide decks, and share them with your team.' },
        { question: 'What can I do with it today?', answer: 'The Presentation Panel turns charts into slide decks you can present and export. iX Report delivers fresh spreadsheet reports on demand or by email. iX Engineer lets you build your own charts and dashboards, and Stories presents dashboards in order. More tools are on the way: iX Chat, Geo, XGap and MetaMatriX.' },
        { question: 'Do I need technical skills?', answer: 'No. Everything is point-and-click. Writing a query is only needed if you build your own reports, and the guides walk you through it.' },
        { question: 'Who can see my work?', answer: 'Only you, until you share it. You choose people by name and decide whether they can view or edit. Access to data always follows each person’s own permissions.' },
        { question: 'How do I get access?', answer: 'Ask your administrator for an account and the access level you need, or use the contact section to talk to us.' },
        { question: 'Who is behind iMatriX?', answer: 'A small team of statisticians, engineers and market-research specialists. You can meet them in the Team section.' },
    ];
    return (
        <section id='faq' className='mt-32'>
            <SectionTitle title="Frequently Asked Questions" description="Quick answers about iMatriX." />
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