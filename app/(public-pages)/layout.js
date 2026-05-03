import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

export const metadata = {
    title: 'iMatriX — Integrated Research & Analytics Platform',
    description: 'A full‑stack operations and analytics platform from IRC Iran (Agah Group International) unifying market research, data engineering and AI for decision‑ready insights.',
    appleWebApp: {
        title: 'iMatriX',
    },
};

export default function Layout({ children }) {
    return (
        <>
            <Navbar />
            {children}
            <Footer />
        </>
    );
}
