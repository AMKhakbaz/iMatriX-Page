'use client';

import { motion } from 'framer-motion';
import { ArrowRightIcon, BarChart3Icon, CalendarIcon, CameraIcon, CheckCircle2Icon, ClockIcon, CpuIcon, EyeIcon, GridIcon, LayersIcon, MessageSquareIcon, PackageIcon, PercentIcon, RefreshCwIcon, ShieldCheckIcon, TagIcon, TargetIcon, TypeIcon, AlertTriangleIcon, MonitorIcon } from 'lucide-react';
import SectionTitle from '@/components/section-title';

const rise = (i = 0) => ({
    initial: { y: 80, opacity: 0 },
    whileInView: { y: 0, opacity: 1 },
    viewport: { once: true },
    transition: { delay: i * 0.08, type: 'spring', stiffness: 320, damping: 70, mass: 1 },
});

const problems = [
    { icon: ClockIcon, title: 'Data arrives too late', text: "Traditional audits take weeks, so decisions run on last quarter's shelf." },
    { icon: AlertTriangleIcon, title: 'Sampled and subjective', text: 'Small samples and manual counts leave blind spots and disputes.' },
    { icon: CameraIcon, title: 'No proof at the point of sale', text: 'Distributors report compliance. You rarely get photo evidence.' },
];

const measures = [
    { icon: PercentIcon, title: 'Share of Shelf', text: 'Your facings vs. all facings in the category.' },
    { icon: MessageSquareIcon, title: 'Share of Voice', text: 'Your presence in ads and point-of-sale material.' },
    { icon: EyeIcon, title: 'Share of Visibility', text: 'How prominent your products are to shoppers.' },
    { icon: GridIcon, title: 'Planogram check', text: 'Is the shelf set up the way you agreed?' },
    { icon: TagIcon, title: 'Price & promotions', text: 'Shelf prices and active promos, by store.' },
    { icon: PackageIcon, title: 'Availability', text: 'In stock or out of stock, store by store.' },
];

const steps = [
    { icon: CameraIcon, title: 'Capture', text: 'Field teams photograph shelves with a standard protocol.' },
    { icon: CpuIcon, title: 'Detect', text: 'Computer vision finds every product and reads brand and SKU.' },
    { icon: CheckCircle2Icon, title: 'Verify', text: 'Human quality control reviews the AI output, so the numbers are trustworthy.' },
    { icon: BarChart3Icon, title: 'Report', text: 'Metrics flow straight into dashboards, stories and presentations.' },
];

const ai = [
    { icon: EyeIcon, title: 'See', text: 'Finds every pack on the shelf photo, even tightly stacked.' },
    { icon: TypeIcon, title: 'Read', text: 'Reads brand and SKU on each pack and matches your product list.' },
    { icon: ShieldCheckIcon, title: 'Verify', text: 'Flags doubtful detections for a human reviewer.' },
    { icon: RefreshCwIcon, title: 'Learn', text: 'Corrections feed the next model update.' },
];

const showcases = [
    { video: 'share', title: 'Every metric, one live dashboard', points: ['Filter anything: format, region or wave, and every chart updates at once.', 'Compare brands: Share of Shelf and Share of Voice side by side.', 'Share it: send a link, schedule an email or present it.'] },
    { video: 'geo', title: 'See where you win, city by city', points: ['Geographic view: brand share by city and store type.', 'Heat map: strong and weak spots at a glance.', 'Written insight: the key gap is called out for you.'] },
    { video: 'map', title: 'Explore every KPI on the map', points: ['Many layers: provinces, stores and density, each with its own KPIs.', 'Filter anything: brand, format or wave, and the map redraws at once.', 'Details on click: open any area for its KPIs and store-level data.'] },
    { video: 'trend', title: 'Track every wave, spot every shift', points: ['Trends by wave: months of share, by brand.', 'Promo impact: see what a campaign really moved.', 'Availability: on-shelf availability at a glance.'] },
];

const platform = [
    { title: 'Query', text: 'Connect your data and ask it questions.' },
    { title: 'Chart', text: 'Pick a chart type, switch in one click.' },
    { title: 'Dashboard', text: 'Arrange charts, add filters.' },
    { title: 'Story', text: 'Present page by page, or export.' },
];

const compare = [
    ['Speed', 'Weeks to compile', 'Rapid, near-continuous reporting'],
    ['Coverage', 'Small sample', 'Large photo base, nationwide'],
    ['Accuracy', 'Manual counts', 'AI detection + human QC'],
    ['Evidence', 'Tick boxes', 'Photo proof for every store'],
    ['Depth', 'A few KPIs', 'Brand, SKU, price, promo, planogram'],
];

const models = [
    { icon: TargetIcon, title: 'Project-based', text: 'One-off study with a defined scope: launch check, audit, competitor snapshot.' },
    { icon: CalendarIcon, title: 'Recurring waves', text: 'Monthly or quarterly tracking to see trends and campaign impact.' },
    { icon: MonitorIcon, title: 'Dedicated dashboard', text: 'A live, always-on dashboard for your brand, refreshed as data arrives.' },
];

function Clip({ name, label }) {
    return (
        <figure className='glass rounded-2xl overflow-hidden aspect-video w-full'>
            <video className='size-full object-cover' src={`/ishelf/${name}.mp4`} poster={`/ishelf/${name}.jpg`} muted loop controls playsInline preload='metadata' aria-label={label} />
        </figure>
    );
}

function Card({ icon: Icon, title, text, i }) {
    return (
        <motion.div className='p-6 rounded-xl glass space-y-3' {...rise(i)}>
            <Icon className='size-7 text-[#00bb31]' />
            <h3 className='text-base font-medium text-white'>{title}</h3>
            <p className='text-gray-100 text-sm/6'>{text}</p>
        </motion.div>
    );
}

export default function IShelfContent() {
    return (
        <main className='px-4'>
            <section className='mt-16 max-w-6xl mx-auto px-2 md:px-6 grid lg:grid-cols-2 gap-10 items-center'>
                <div>
                    <p className='text-[#00bb31] font-medium'>iShelF · shelf intelligence</p>
                    <h1 className='mt-3 text-4xl md:text-5xl font-semibold tracking-tight'>Is your product really on the shelf?</h1>
                    <p className='mt-5 text-gray-100 max-w-xl'>iShelF turns shelf photos into measurements: share of shelf, voice and visibility, planograms, prices and availability. AI reads every photo, people check it, and the results land in live iMatriX dashboards you can filter, share and present.</p>
                    <div className='mt-8 flex flex-wrap gap-3'>
                        <a href='#contact' className='btn glass'>Book a demo</a>
                        <a href='#how' className='btn glass'>How it works <ArrowRightIcon className='size-4 ml-1 inline' /></a>
                    </div>
                </div>
                <Clip name='share' label='iShelF dashboard with sample data' />
            </section>

            <section className='mt-32'>
                <SectionTitle title="You can't manage what you can't see" description='Three gaps that traditional shelf audits leave open.' />
                <div className='grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto px-2 md:px-6'>
                    {problems.map((p, i) => <Card key={p.title} {...p} i={i} />)}
                </div>
            </section>

            <section className='mt-32 max-w-6xl mx-auto px-2 md:px-6'>
                <SectionTitle title='Every province. One live picture.' description='Field teams in all 31 provinces photograph shelves on their phones. The photos reach our servers, AI and quality control process them, and the results appear on your desktop in live dashboards.' />
                <div className='mt-10'><Clip name='nation' label='Data flowing from stores in all 31 provinces to your dashboards' /></div>
            </section>

            <section className='mt-32'>
                <SectionTitle title='Six measurements that show your real position' description='Everything below comes from the same set of shelf photos.' />
                <div className='grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto px-2 md:px-6'>
                    {measures.map((m, i) => <Card key={m.title} {...m} i={i} />)}
                </div>
            </section>

            <section id='how' className='mt-32'>
                <SectionTitle title='From a shelf photo to a decision in four steps' description='A standard protocol in the field, automatic reading, human checks, and a report that updates itself.' />
                <div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10 max-w-6xl mx-auto px-2 md:px-6'>
                    {steps.map((s, i) => (
                        <motion.div key={s.title} className='p-6 rounded-xl glass space-y-3' {...rise(i)}>
                            <div className='flex items-center justify-between'>
                                <s.icon className='size-7 text-[#00bb31]' />
                                <span className='text-2xl font-semibold text-gray-300'>0{i + 1}</span>
                            </div>
                            <h3 className='text-base font-medium text-white'>{s.title}</h3>
                            <p className='text-gray-100 text-sm/6'>{s.text}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            <section className='mt-32 max-w-6xl mx-auto px-2 md:px-6'>
                <SectionTitle title='The AI inside: it reads the shelf, people check it' description='Computer vision does the counting. Human reviewers keep the numbers honest.' />
                <div className='grid lg:grid-cols-2 gap-8 mt-10 items-center'>
                    <Clip name='ai' label='AI shelf detection with sample images' />
                    <div className='grid sm:grid-cols-2 gap-4'>
                        {ai.map((a, i) => <Card key={a.title} {...a} i={i} />)}
                    </div>
                </div>
            </section>

            <section className='mt-32 max-w-6xl mx-auto px-2 md:px-6 space-y-20'>
                <SectionTitle title='Live dashboards' description='All figures shown are sample data.' />
                {showcases.map((s, i) => (
                    <motion.div key={s.video} className={`grid lg:grid-cols-2 gap-8 items-center ${i % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`} {...rise()}>
                        <Clip name={s.video} label={s.title} />
                        <div>
                            <h3 className='text-2xl font-semibold'>{s.title}</h3>
                            <ul className='mt-4 space-y-3 text-gray-100'>
                                {s.points.map((p) => <li key={p} className='flex gap-3'><CheckCircle2Icon className='size-5 shrink-0 mt-0.5 text-[#00bb31]' />{p}</li>)}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </section>

            <section className='mt-32 max-w-6xl mx-auto px-2 md:px-6'>
                <SectionTitle title='One platform, from query to story' description='The dashboards are built in iMatriX, so your team can go further than the standard views.' />
                <div className='grid lg:grid-cols-2 gap-8 mt-10 items-center'>
                    <Clip name='platform' label='iMatriX building a dashboard with sample data' />
                    <div className='grid grid-cols-2 gap-4'>
                        {platform.map((p, i) => (
                            <motion.div key={p.title} className='p-5 rounded-xl glass space-y-2' {...rise(i)}>
                                <LayersIcon className='size-6 text-[#00bb31]' />
                                <h3 className='font-medium text-white'>{p.title}</h3>
                                <p className='text-gray-100 text-sm/6'>{p.text}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            <section className='mt-32'>
                <SectionTitle title='Why this beats traditional audits' description='The right-hand column is what you get with iShelF.' />
                <div className='glass rounded-xl max-w-4xl mx-auto mt-10 overflow-x-auto'>
                    <table className='w-full text-left text-sm/6'>
                        <thead>
                            <tr className='text-gray-300'><th className='p-4'></th><th className='p-4 font-medium'>Traditional audit</th><th className='p-4 font-medium text-[#00bb31]'>iShelF</th></tr>
                        </thead>
                        <tbody>
                            {compare.map((r) => (
                                <tr key={r[0]} className='border-t border-white/10'>
                                    <td className='p-4 font-medium text-white'>{r[0]}</td>
                                    <td className='p-4 text-gray-300'>{r[1]}</td>
                                    <td className='p-4 text-white'>{r[2]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </section>

            <section className='mt-32'>
                <SectionTitle title='Three ways to work with us' description='Most clients start with a pilot and move to recurring waves.' />
                <div className='grid md:grid-cols-3 gap-6 mt-10 max-w-6xl mx-auto px-2 md:px-6'>
                    {models.map((m, i) => <Card key={m.title} {...m} i={i} />)}
                </div>
            </section>

            <section id='contact' className='mt-32 mb-8 text-center'>
                <SectionTitle title="Let's look at your shelves together" description='Book a 30-minute demo, or start with a pilot: one category, one city, real photos and a full report.' />
                <div className='mt-8 flex flex-wrap justify-center gap-3'>
                    <a href='mailto:a.khakbaz@irc-group.org?subject=iShelF%20demo' className='btn glass'>Email us</a>
                    <a href='/#contact' className='btn glass'>Other ways to reach us</a>
                </div>
            </section>
        </main>
    );
}
