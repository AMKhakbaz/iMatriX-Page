'use client';

import FaqSection from '@/sections/faq-section';
import HeroSection from '@/sections/hero-section';
import ProductsSection from '@/sections/products-section';
import HowItWorks from '@/sections/how-it-works';
import TeamSection from '@/sections/team-section';
import ContactSection from '@/sections/contact-section';

export default function Page() {
    return (
        <main className='px-4'>
            <HeroSection />
            <ProductsSection />
            <HowItWorks />
            <TeamSection />
            <FaqSection />
            <ContactSection />
        </main>
    );
}
