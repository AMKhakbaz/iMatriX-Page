import SectionTitle from '@/components/section-title';
import { motion } from 'framer-motion';
import { Mail, Linkedin } from 'lucide-react';

// Data for core team members. Each entry includes contact links (LinkedIn and email),
// along with an image, name, role and concise description. Detailed bios are available in the FAQ section.
const teamMembers = [
    {
        name: 'Hosein Nematolahi',
        role: 'Product Manager',
        description: 'Drives product strategy and vision, defines the roadmap, and aligns features with market and business objectives.',
        image: '/team/hosein-nematolahi.jpg',
        linkedin: 'https://www.linkedin.com/in/hosein-nematolahi-47a52099/',
        email: 'h.nematolahi@irc-group.org',
    },
    {
        name: 'Amir Mohammad Khakbaz',
        role: 'AI & Tech Lead',
        description: 'Statistics mind, AI drive. Builds geo-dashboards & ML models.',
        image: '/team/amir-mohammad-khakbaz.jpg',
        linkedin: 'https://www.linkedin.com/in/amkhakbaz/',
        email: 'a.khakbaz@irc-group.org',
    },
    {
        name: 'Saber Sadeghi Sefat',
        role: 'Database Architect',
        description: 'Designs data models and pipelines, ensuring integrity, performance, and secure storage.',
        image: '/team/saber-sadeghi-sefat.jpg',
        linkedin: 'https://www.linkedin.com/in/saber-sadeghi-sefat-b919627a/',
        email: 's.sadeghi@irc-group.org',
    },
    {
        name: 'Somayye Adine',
        role: 'ML & Software Developer',
        description: 'Stats & code fusion. Builds smart ML solutions.',
        image: '/team/somayye-adine.jpg',
        linkedin: 'https://www.linkedin.com/in/somayye-adine-5a4a36245/',
        email: 's.adine@irc-group.org',
    },
];

export default function TeamSection() {
    return (
        <section id='team' className='mt-32'>
            <SectionTitle
                title='Core Team'
                description='Meet the team driving iMatriX platform and research innovations.'
            />
            <div className='mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-center px-6'>
                {teamMembers.map((member, index) => (
                    <motion.div
                        key={index}
                        className='flex flex-col items-center text-center glass p-5 rounded-xl hover:-translate-y-0.5'
                        initial={{ y: 150, opacity: 0 }}
                        whileInView={{ y: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.15, type: 'spring', stiffness: 320, damping: 70, mass: 1 }}
                    >
                        <img src={member.image} alt={member.name} className='rounded-full w-24 h-24 object-cover' />
                        <h3 className='mt-4 font-medium text-white'>{member.name}</h3>
                        <p className='text-sm text-gray-100 italic'>{member.role}</p>
                        <p className='text-sm text-gray-200 mt-2 line-clamp-4'>{member.description}</p>
                        {/* Contact icons for LinkedIn and email */}
                        <div className='flex gap-4 mt-4'>
                            {member.linkedin && (
                                <a
                                    href={member.linkedin}
                                    target='_blank'
                                    rel='noopener noreferrer'
                                    aria-label={`${member.name} LinkedIn`}
                                    className='hover:text-gray-300 transition'
                                >
                                    <Linkedin className='w-5 h-5 text-[#F26A06]' />
                                </a>
                            )}
                            {member.email && (
                                <a
                                    href={`mailto:${member.email}`}
                                    aria-label={`${member.name} email`}
                                    className='hover:text-gray-300 transition'
                                >
                                    <Mail className='w-5 h-5 text-[#F26A06]' />
                                </a>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}