import React, { useEffect } from 'react';
import { Contact } from '../components/Contact';
import { PageHeader } from '../components/PageHeader';

export const ContactPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-[#FAFAFA] min-h-screen">
            <PageHeader
                title="Get In Touch"
                subtitle="Ready to elevate your event? Schedule a private consultation today."
                image="/assets/hero-bg.png"
            />
            {/* We might need to adjust the padding of the Contact component. */}
            <Contact />
        </div>
    );
};
