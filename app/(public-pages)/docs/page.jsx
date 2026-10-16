import Link from 'next/link';
import { ArrowRightIcon } from 'lucide-react';
import { docs, docSlugs } from '@/lib/docs-content';

export const metadata = {
    title: 'Docs — iMatriX',
    description: 'Usage guides for the iMatriX Presentation Panel, iX Report, iX Engineer and Stories.',
};

export default function DocsIndex() {
    return (
        <main className='px-4 max-w-4xl mx-auto mt-16'>
            <h1 className='text-4xl md:text-5xl font-semibold tracking-tight'>Documentation</h1>
            <p className='mt-4 text-gray-100 max-w-xl'>Short, practical guides: what each tool does, how to start, and how to get the most out of it. More guides arrive as new tools launch.</p>
            <div className='grid sm:grid-cols-2 gap-6 mt-10'>
                {docSlugs.map((slug) => (
                    <Link key={slug} href={`/docs/${slug}`} className='glass rounded-xl p-6 space-y-3 transition hover:-translate-y-0.5 hover:bg-white/15'>
                        <h2 className='text-lg font-medium'>{docs[slug].title}</h2>
                        <p className='text-gray-100 text-sm/6'>{docs[slug].summary}</p>
                        <p className='flex items-center gap-2 text-[#00bb31]'>Open guide <ArrowRightIcon className='size-4' /></p>
                    </Link>
                ))}
            </div>
        </main>
    );
}
