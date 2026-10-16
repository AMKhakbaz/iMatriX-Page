import { motion } from 'framer-motion';
import SectionTitle from '@/components/section-title';
import VideoSlot from '@/components/video-slot';

const steps = [
    { n: '01', title: 'Open your data', text: 'Sign in and find the dashboards and databases you have access to, all in one window.' },
    { n: '02', title: 'Shape the answer', text: 'Filter, chart and arrange. Build a report in your own spreadsheet layout or a deck of live charts.' },
    { n: '03', title: 'Share it', text: 'Download, email on a schedule, present full screen, or share with colleagues by name.' },
];

export default function HowItWorks() {
    return (
        <section id='how' className='mt-32'>
            <SectionTitle title='How it works' description='From question to a finished deliverable in three steps.' />
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 px-2 md:px-6 max-w-6xl mx-auto'>
                {steps.map((s, i) => (
                    <motion.div
                        key={s.n}
                        className='p-6 rounded-xl glass space-y-3'
                        initial={{ y: 100, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.12, type: 'spring', stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <p className='text-2xl font-semibold text-[#00bb31]'>{s.n}</p>
                        <h3 className='text-base font-medium text-white'>{s.title}</h3>
                        <p className='text-gray-100'>{s.text}</p>
                    </motion.div>
                ))}
            </div>
            <div className='grid md:grid-cols-2 gap-6 max-w-6xl mx-auto mt-12 px-2 md:px-6'>
                <div><VideoSlot name='presentation' /><p className='mt-3 text-center text-gray-100'>Presentation Panel</p></div>
                <div><VideoSlot name='report' /><p className='mt-3 text-center text-gray-100'>iX Report</p></div>
                <div><VideoSlot name='engineer' /><p className='mt-3 text-center text-gray-100'>iX Engineer</p></div>
                <div><VideoSlot name='stories' /><p className='mt-3 text-center text-gray-100'>Stories</p></div>
            </div>
        </section>
    );
}
