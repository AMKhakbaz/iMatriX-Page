'use client';

import FaqSection from '@/sections/faq-section';
import Features from '@/sections/features';
import HeroSection from '@/sections/hero-section';
import WorkflowSteps from '@/sections/workflow-steps';
import TeamSection from '@/sections/team-section';
import AboutSection from '@/sections/about-section';

export default function Page() {
    return (
        <main className='px-4'>
            <HeroSection />
            <Features />
            <WorkflowSteps />
            <TeamSection />
            <AboutSection />
            <FaqSection />
        </main>
    );
}
