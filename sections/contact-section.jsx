import SectionTitle from '@/components/section-title';
import { motion } from 'framer-motion';

export default function ContactSection() {
    return (
        <section id='contact' className='mt-32'>
            <SectionTitle
                title='Contact & Links'
                description='Reach out to our team or explore more about iMatriX.'
            />
            <motion.div
                className='mt-6 space-y-4 text-center'
                initial={{ opacity: 0, y: 120 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 240, damping: 70, mass: 1 }}
            >
                <p>
                    <a href='https://irc-group.org/' className='underline hover:text-gray-300' target='_blank' rel='noopener noreferrer'>IRC Iran (Agah Group International) Website</a>
                </p>
                <p>Amir&nbsp;Mohammad&nbsp;Khakbaz — <a href='https://www.linkedin.com/in/amkhakbaz/' className='underline hover:text-gray-300' target='_blank' rel='noopener noreferrer'>LinkedIn</a> · <a href='mailto:a.khakbaz@irc-group.org' className='underline hover:text-gray-300'>Email</a></p>
                <p>Hosein&nbsp;Nematolahi — <a href='https://www.linkedin.com/in/hosein-nematolahi-47a52099/' className='underline hover:text-gray-300' target='_blank' rel='noopener noreferrer'>LinkedIn</a> · <a href='mailto:h.nematolahi@irc-group.org' className='underline hover:text-gray-300'>Email</a></p>
                <p>Somayye&nbsp;Adine — <a href='https://www.linkedin.com/in/somayye-adine-5a4a36245/' className='underline hover:text-gray-300' target='_blank' rel='noopener noreferrer'>LinkedIn</a> · <a href='mailto:s.adine@irc-group.org' className='underline hover:text-gray-300'>Email</a></p>
                <p>Saber&nbsp;Sadeghi&nbsp;Sefat — <a href='https://www.linkedin.com/in/saber-sadeghi-sefat-b919627a/' className='underline hover:text-gray-300' target='_blank' rel='noopener noreferrer'>LinkedIn</a> · <a href='mailto:s.sadeghi@irc-group.org' className='underline hover:text-gray-300'>Email</a></p>
            </motion.div>
        </section>
    );
}