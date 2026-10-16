import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRightIcon, BarChart3Icon, FileSpreadsheetIcon, MessageSquareIcon, MapIcon, PresentationIcon, SlidersHorizontalIcon, SearchCheckIcon, LibraryIcon, LayersIcon } from 'lucide-react';
import SectionTitle from '@/components/section-title';
import { products } from '@/lib/products';

const icons = {
    presentation: PresentationIcon,
    report: FileSpreadsheetIcon,
    engineer: SlidersHorizontalIcon,
    stories: LayersIcon,
    chat: MessageSquareIcon,
    geo: MapIcon,
    xgap: SearchCheckIcon,
    meta: LibraryIcon,
};

export default function ProductsSection() {
    return (
        <section id='products' className='mt-32'>
            <SectionTitle
                title='One platform, every step from data to decision'
                description='Pick the tool for the job. Each one works on its own and they work even better together.'
            />
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-2 md:px-6 max-w-6xl mx-auto'>
                {products.map((p, index) => {
                    const Icon = icons[p.icon] || BarChart3Icon;
                    const live = Boolean(p.slug);
                    const card = (
                        <motion.div
                            className={`p-6 rounded-xl space-y-3 glass h-full transition-all duration-300 ${live ? 'hover:-translate-y-0.5 hover:bg-white/15' : 'opacity-70'}`}
                            initial={{ y: 100, opacity: 0 }}
                            whileInView={{ y: 0, opacity: live ? 1 : 0.7 }}
                            viewport={{ once: true }}
                            transition={{ delay: (index % 3) * 0.12, type: 'spring', stiffness: 320, damping: 70, mass: 1 }}
                        >
                            <div className='flex items-center justify-between'>
                                <Icon className='size-8' />
                                {!live && <span className='text-xs rounded-full px-3 py-1 glass'>In development</span>}
                            </div>
                            <h3 className='text-base font-medium text-white'>{p.name}</h3>
                            <p className='text-gray-100'>{live ? p.blurb : p.tagline}</p>
                            {live && (
                                <p className='flex items-center gap-2 pt-1 text-[#00bb31]'>
                                    Read the guide <ArrowRightIcon className='size-4' />
                                </p>
                            )}
                        </motion.div>
                    );
                    return live ? (
                        <Link key={p.name} href={`/docs/${p.slug}`} className='block'>
                            {card}
                        </Link>
                    ) : (
                        <div key={p.name}>{card}</div>
                    );
                })}
            </div>
        </section>
    );
}
