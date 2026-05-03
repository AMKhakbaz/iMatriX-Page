import SectionTitle from '@/components/section-title';
import { motion } from 'framer-motion';
const Brand = () => (
  <>
    i<span style={{ color: '#000000' }}>M</span>atriX
  </>
);

export default function AboutSection() {
  return (
    <section id='about' className='mt-32'>
      <SectionTitle
        title={<>About <Brand /></>}
        description='Changing the rules of marketing with AI-driven insights, advanced data modeling, and seamless workflows.'
      />
      <motion.div
        className='mt-6 space-y-4 max-w-3xl mx-auto text-center'
        initial={{ opacity: 0, y: 120 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 240, damping: 70, mass: 1 }}
      >
        <p className='text-gray-100'>
          At <strong><Brand /></strong>, we are rewriting the rules of <strong>marketing</strong> through technology. As a forward-thinking startup platform, we combine the power of <strong>Artificial Intelligence</strong> and advanced <strong>Machine Learning</strong> algorithms to transform the most complex market data into a seamless, actionable <strong>workflow</strong>.
        </p>
        <p className='text-gray-100'>
          By utilizing precise customer behavior <strong>modeling</strong> and real-time competitor analysis, we eliminate the guesswork—making your strategic <strong>decision-making</strong> the fastest, smartest, and most reliable part of your business. <Brand /> is here to turn raw data into pinpoint strategies, keeping you always one step ahead of the market.
        </p>
      </motion.div>
    </section>
  );
}