'use client';
import { LinkedinIcon } from "lucide-react";
// Import icons only; we no longer use the Next.js Image component for the logo.
import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
    // Footer navigation links to sections of the page.
    const links = [
        { name: 'Home', href: '/' },
        { name: 'Products', href: '/#products' },
        { name: 'How it works', href: '/#how' },
        { name: 'Docs', href: '/docs' },
        { name: 'Team', href: '/#team' },
        { name: 'FAQ', href: '/#faq' },
        { name: 'Contact', href: '/#contact' },
    ];
    return (
        <motion.footer className="flex flex-col items-center px-4 md:px-16 lg:px-24 justify-center w-full pt-16 mt-40 glass border-0"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            {/* Brand mark: show the iMatriX name with a green “M”. */}
            <a href='/' className='flex items-center'>
                <span className='text-xl md:text-2xl font-semibold'>i<span style={{ color: '#00bb31' }}>M</span>atriX</span>
            </a>

            <div className="flex flex-wrap items-center justify-center gap-8 py-8">
                {links.map((link, index) => (
                    <Link key={index} href={link.href} className='transition hover:text-gray-300'>
                        {link.name}
                    </Link>
                ))}
            </div>
            <div className="flex items-center gap-6 pb-6">
                {/* You can link to your organisation’s social profile here. Only LinkedIn is provided as an example. */}
                <a href="https://www.linkedin.com/company/agah-irciran" className="hover:-translate-y-0.5 text-gray-200 transition-all duration-300" aria-label="LinkedIn">
                    <LinkedinIcon />
                </a>
            </div>
            <hr className="w-full border-white/20 mt-6" />
            <div className="flex flex-col md:flex-row items-center w-full justify-between gap-4 py-4">
                <p>iMatriX — reports, presentations and dashboards from your data</p>
                <p>Copyright © 2026 iMatriX. All rights reserved.</p>
            </div>
        </motion.footer>
    );
};