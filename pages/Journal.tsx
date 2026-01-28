import React, { useEffect } from 'react';
import { Blog } from '../components/Blog';
import { PageHeader } from '../components/PageHeader';

export const JournalPage: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="bg-white min-h-screen">
            <PageHeader
                title="The Journal"
                subtitle="Industry insights, design trends, and behind-the-scenes stories."
            />
            <Blog />
        </div>
    );
};
