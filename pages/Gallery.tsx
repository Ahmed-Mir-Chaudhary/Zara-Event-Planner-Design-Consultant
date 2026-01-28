import React, { useEffect } from 'react';
import { Portfolio } from '../components/Portfolio';
import { PageHeader } from '../components/PageHeader';

export const GalleryPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white min-h-screen">
            <PageHeader
                title="Curated Events"
                subtitle="A visual journey through our finest events and designs."
                image="/assets/portfolio/red-rose-stage.jpg" // Using one of the provided images for variety or keeping default
            />
            <Portfolio />
        </div>
    );
};
