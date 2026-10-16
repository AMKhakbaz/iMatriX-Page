import SectionTitle from '@/components/section-title';
import { motion } from 'framer-motion';

export default function ContactSection() {
    return (
        <section id='contact' className='mt-32'>
            <SectionTitle title='Get in touch' description='Want to see iMatriX with your own data? Talk to the team.' />
            <motion.div
                className='mt-6 flex flex-wrap items-center justify-center gap-4'
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 240, damping: 70, mass: 1 }}
            >
                <a href='mailto:a.khakbaz@irc-group.org' className='btn glass'>Email us</a>
                <a href='https://panel.imatrix.ir/login' className='btn glass' target='_blank' rel='noopener noreferrer'>Log in</a>
            </motion.div>
        </section>
    );
}
