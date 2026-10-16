import Footer from '@/components/footer';
import Navbar from '@/components/navbar';

export const metadata = {
    title: 'iMatriX — Reports, Presentations and Dashboards',
    description: 'Build live reports, slide decks and dashboards from your data, and share them with your team. Guides for the Presentation Panel and iX Report.',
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
