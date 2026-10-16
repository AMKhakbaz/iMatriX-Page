import Link from 'next/link';
import { notFound } from 'next/navigation';
import { docs, docSlugs } from '@/lib/docs-content';
import DocBlocks from '@/components/doc-blocks';
import VideoSlot from '@/components/video-slot';

export function generateStaticParams() {
    return docSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const doc = docs[slug];
    return doc ? { title: `${doc.title} — iMatriX Docs`, description: doc.summary } : {};
}

export default async function DocPage({ params }) {
    const { slug } = await params;
    const doc = docs[slug];
    if (!doc) notFound();
    return (
        <main className='px-4 max-w-6xl mx-auto mt-12 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-12'>
            <aside className='lg:sticky lg:top-24 lg:self-start mb-8 lg:mb-0 space-y-6 text-sm'>
                <div>
                    <p className='text-xs uppercase tracking-wider text-gray-300 mb-2'>Guides</p>
                    <ul className='space-y-1'>
                        {docSlugs.map((s) => (
                            <li key={s}>
                                <Link href={`/docs/${s}`} className={`block rounded-md px-3 py-1.5 transition hover:bg-white/10 ${s === slug ? 'bg-white/10 text-[#00bb31]' : 'text-gray-100'}`}>
                                    {docs[s].title}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                    <p className='text-xs uppercase tracking-wider text-gray-300 mb-2'>On this page</p>
                    <ul className='space-y-1'>
                        {doc.sections.map((s) => (
                            <li key={s.id}><a href={`#${s.id}`} className='block px-3 py-1 text-gray-100 transition hover:text-white'>{s.title}</a></li>
                        ))}
                    </ul>
                </div>
            </aside>
            <article className='min-w-0 max-w-3xl'>
                <p className='text-sm text-[#00bb31]'><Link href='/docs'>Docs</Link> / {doc.title}</p>
                <h1 className='mt-2 text-4xl md:text-5xl font-semibold tracking-tight'>{doc.title}</h1>
                <p className='mt-4 text-gray-100 text-base/7'>{doc.summary}</p>
                {doc.video && <VideoSlot name={doc.video} className='mt-8' />}
                {doc.sections.map((s) => (
                    <section key={s.id} id={s.id} className='mt-14 scroll-mt-24 space-y-4'>
                        <h2 className='text-2xl font-semibold'>{s.title}</h2>
                        <DocBlocks blocks={s.blocks} />
                    </section>
                ))}
                {doc.related?.length > 0 && (
                    <section className='mt-14'>
                        <h2 className='text-2xl font-semibold'>Related</h2>
                        <div className='mt-4 flex flex-wrap gap-3'>
                            {doc.related.map((r) => (
                                <Link key={r} href={`/docs/${r}`} className='btn glass'>{docs[r].title}</Link>
                            ))}
                        </div>
                    </section>
                )}
            </article>
        </main>
    );
}
