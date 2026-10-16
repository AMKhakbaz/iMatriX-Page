import { InfoIcon } from 'lucide-react';

export default function DocBlocks({ blocks }) {
    return blocks.map((b, i) => {
        switch (b.type) {
            case 'p':
                return <p key={i} className='text-gray-100 text-sm/7'>{b.text}</p>;
            case 'h3':
                return <h3 key={i} className='text-base font-medium text-white pt-4'>{b.text}</h3>;
            case 'ul':
                return (
                    <ul key={i} className='space-y-2 text-gray-100 text-sm/7'>
                        {b.items.map((t, j) => (
                            <li key={j} className='flex gap-3'><span className='mt-2.5 size-1.5 shrink-0 rounded-full bg-[#00bb31]' />{t}</li>
                        ))}
                    </ul>
                );
            case 'ol':
                return (
                    <ol key={i} className='space-y-3 text-gray-100 text-sm/7'>
                        {b.items.map((t, j) => (
                            <li key={j} className='flex gap-3'>
                                <span className='flex size-6 shrink-0 items-center justify-center rounded-full glass text-xs font-medium text-[#00bb31]'>{j + 1}</span>
                                {t}
                            </li>
                        ))}
                    </ol>
                );
            case 'table':
                return (
                    <div key={i} className='overflow-x-auto rounded-xl glass'>
                        <table className='w-full text-left text-sm'>
                            <thead className='border-b border-white/20 text-white'>
                                <tr>{b.head.map((h) => <th key={h} className='px-4 py-3 font-medium'>{h}</th>)}</tr>
                            </thead>
                            <tbody className='text-gray-100'>
                                {b.rows.map((r, j) => (
                                    <tr key={j} className='border-t border-white/10'>
                                        {r.map((c, k) => <td key={k} className='px-4 py-3 align-top'>{c}</td>)}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                );
            case 'tip':
                return (
                    <div key={i} className='flex gap-3 rounded-xl glass p-4 text-sm/6 text-gray-100'>
                        <InfoIcon className='size-5 shrink-0 text-[#00bb31]' />
                        <p>{b.text}</p>
                    </div>
                );
            default:
                return null;
        }
    });
}
