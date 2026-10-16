import { PlayCircleIcon } from 'lucide-react';
import { media } from '@/lib/media';

// Plays a promo video from lib/media.js, or shows a placeholder frame until one is published.
export default function VideoSlot({ name, className = '' }) {
    const item = media[name];
    if (!item) return null;
    return (
        <figure className={`glass rounded-2xl overflow-hidden aspect-video w-full ${className}`}>
            {item.src ? (
                <video
                    className='size-full object-cover'
                    src={item.src}
                    poster={item.poster || undefined}
                    muted
                    controls
                    playsInline
                    preload='metadata'
                    aria-label={item.title}
                />
            ) : (
                <div className='size-full flex flex-col items-center justify-center gap-3 text-gray-200'>
                    <PlayCircleIcon className='size-12 opacity-70' />
                    <p className='text-sm'>{item.title} — video coming soon</p>
                </div>
            )}
        </figure>
    );
}
