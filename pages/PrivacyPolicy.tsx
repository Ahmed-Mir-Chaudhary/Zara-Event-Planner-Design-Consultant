import React, { useEffect } from 'react';

export const PrivacyPolicy: React.FC = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="pt-32 pb-20 min-h-screen bg-white">
            <div className="max-w-4xl mx-auto px-6">
                <h1 className="text-4xl md:text-5xl font-display font-bold mb-8 text-[#1A1A1A]">Privacy Policy</h1>
                <p className="text-gray-500 mb-12">Last Updated: January 2026</p>

                <div className="prose prose-lg max-w-none prose-headings:font-display prose-p:text-gray-600">
                    <p>
                        At Zara's Event Planner, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy outlines how we collect, use, and safeguard your data when you visit our website or use our services.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">1. Information We Collect</h3>
                    <p>
                        We may collect personal information that you voluntarily provide to us when you:
                        <ul className="list-disc pl-6 mt-4 space-y-2">
                            <li>Submit an inquiry or contact form.</li>
                            <li>Book a consultation or service.</li>
                            <li>Subscribe to our newsletter.</li>
                        </ul>
                        This information may include your name, email address, phone number, event date, and specific event details.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">2. How We Use Your Information</h3>
                    <p>
                        We use the information we collect to:
                        <ul className="list-disc pl-6 mt-4 space-y-2">
                            <li>Respond to your inquiries and provide requested services.</li>
                            <li>Process bookings and payments.</li>
                            <li>Send you updates, newsletters, and promotional materials (you may opt-out at any time).</li>
                            <li>Improve our website and customer experience.</li>
                        </ul>
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">3. Data Security</h3>
                    <p>
                        We implement industry-standard security measures to protect your personal information from unauthorized access, disclosure, alteration, or destruction. However, please be aware that no method of transmission over the internet is 100% secure.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">4. Third-Party Services</h3>
                    <p>
                        We may use third-party service providers to assist with our operations (e.g., payment processing, analytics). These providers may have access to your personal information only to perform specific tasks on our behalf and are obligated to keep it confidential.
                    </p>

                    <h3 className="text-2xl font-bold mt-8 mb-4">5. Contact Us</h3>
                    <p>
                        If you have any questions about this Privacy Policy, please contact us at <a href="mailto:info@zaraevents.com" className="text-[#D4AF37]">info@zaraevents.com</a>.
                    </p>
                </div>
            </div>
        </div>
    );
};
