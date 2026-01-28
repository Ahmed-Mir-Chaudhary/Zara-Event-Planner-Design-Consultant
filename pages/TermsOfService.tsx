import React, { useEffect } from 'react';

export const TermsOfService: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-6">
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 text-[#1A1A1A]">Terms of Service</h1>
                <p className="text-gray-500 mb-12">Last Updated: January 2026</p>

                <div className="prose prose-lg max-w-none prose-headings:font-display prose-p:text-gray-600">
                    <p>
                        Welcome to Zara's Event Planner. By accessing our website and using our services, you agree to comply with and be bound by the following terms and conditions.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">1. Services</h3>
                    <p>
                        We provide professional event planning, design, and consultation services. The specific details, scope, and pricing of our services will be outlined in a separate agreement or contract provided upon booking.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">2. Bookings and Payments</h3>
                    <p>
                        All bookings are subject to availability. A deposit or retainer may be required to secure your date and services. Payment terms, including due dates and cancellation policies, will be specified in your service agreement.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">3. Intellectual Property</h3>
                    <p>
                        All content on this website, including text, images, logos, and designs, is the property of Zara's Event Planner and is protected by copyright and other intellectual property laws. You may not use, reproduce, or distribute any content without our prior written permission.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">4. Limitation of Liability</h3>
                    <p>
                        To the fullest extent permitted by law, Zara's Event Planner shall not be liable for any indirect, incidental, special, or consequential damages arising out of or in connection with your use of our website or services.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">5. Changes to Terms</h3>
                    <p>
                        We reserve the right to modify these Terms of Service at any time. Any changes will be effective immediately upon posting on this website. Your continued use of the website constitutes your acceptance of the revised terms.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">6. Governing Law</h3>
                    <p>
                        These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which we operate.
                    </p>
                </div>
            </div>
        </div>
    );
};
