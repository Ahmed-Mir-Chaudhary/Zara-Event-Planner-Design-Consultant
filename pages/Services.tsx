import React, { useEffect } from 'react';
import { Services } from '../components/Services';
import { PageHeader } from '../components/PageHeader';

export const ServicesPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-[#1A1A1A] min-h-screen">
            <PageHeader
                title="Our Services"
                subtitle="Bespoke planning and design for weddings, galas, and corporate events."
                image="/assets/hero-bg.png"
            />
            {/* We might need to adjust the padding of the Services component or pass a prop to transparentize its background if needed, but it already has a dark background. */}
            <Services />
        </div>
    );
};
