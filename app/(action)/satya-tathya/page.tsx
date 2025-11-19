
"use client";
import React from 'react';
import Link from 'next/link';
import { Shield, FileText, CheckSquare, BarChart2, Eye } from 'lucide-react';

// --- Mock Data for Statistics ---
const MOCK_STATS = [
  { value: '1,204', label: 'Reports Filed', description: 'Total anonymous reports submitted.' },
  { value: '789', label: 'Cases Verified', description: 'Reports that have passed initial verification.' },
  { value: '152', label: 'Actions Taken', description: 'Cases leading to official action or penalties.' },
  { value: '99.8%', label: 'Anonymity Rate', description: 'Our commitment to protecting your identity.' },
];

// --- Sub-Component: How It Works Step ---
const HowItWorksStep = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
    <div className="flex">
        <div className="flex-shrink-0 mr-4">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-red-500 text-white">
                {icon}
            </div>
        </div>
        <div>
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-1 text-gray-600">{description}</p>
        </div>
    </div>
);

// --- Main Page Component ---
export default function SatyaTathyaLandingPage() {
    return (
        <div className="bg-gray-50">
            {/* Hero Section */}
            <section className="relative bg-red-700 text-white py-20 shadow-lg">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">
                        SatyaTathya (The Truth Initiative)
                    </h1>
                    <p className="mt-4 max-w-3xl mx-auto text-xl text-red-200">
                        A secure and anonymous platform for citizens to report corruption, waste, and malpractice in public services. Your voice matters.
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Link
                            href="/satya-tathya/submit"
                            className="px-8 py-3 border border-transparent text-base font-medium rounded-full text-red-700 bg-white hover:bg-gray-100 transition duration-150 shadow-lg transform hover:scale-105"
                        >
                            File a Report Anonymously
                        </Link>
                        <Link
                            href="/satya-tathya/board"
                            className="px-8 py-3 border-2 border-white text-base font-medium rounded-full text-white hover:bg-white hover:text-red-700 transition duration-150"
                        >
                            View the Wall of Reports
                        </Link>
                    </div>
                </div>
            </section>

            {/* Statistics Section */}
            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-12">
                        Impact at a Glance
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {MOCK_STATS.map((stat, index) => (
                            <div key={index} className="bg-gray-50 p-6 rounded-xl shadow-md border-t-4 border-red-500 text-center">
                                <p className="text-4xl font-bold text-red-600">{stat.value}</p>
                                <h3 className="mt-3 text-lg font-medium text-gray-900">{stat.label}</h3>
                                <p className="mt-1 text-sm text-gray-500">{stat.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900">Your Shield Against Corruption</h2>
                        <p className="mt-4 text-lg text-gray-600">
                            Our process is designed with your security and anonymity as the highest priority.
                        </p>
                    </div>

                    <div className="mt-12 space-y-10">
                        <HowItWorksStep
                            icon={<FileText size={24} />}
                            title="1. Submit Your Report Securely"
                            description="Use our end-to-end encrypted form to detail the incident. You can attach evidence like photos, documents, or videos. We never track your IP address or personal information."
                        />
                        <HowItWorksStep
                            icon={<Shield size={24} />}
                            title="2. Receive a Unique Case Key"
                            description="After submission, you get a unique, untraceable key. This is the only way to track your case status. Lose the key, and the link to your report is lost forever."
                        />
                        <HowItWorksStep
                            icon={<CheckSquare size={24} />}
                            title="3. Independent Verification"
                            description="Our team of independent reviewers, including journalists and legal experts, verifies your report. They cross-reference claims with public data and, if necessary, conduct discreet follow-ups."
                        />
                        <HowItWorksStep
                            icon={<Eye size={24} />}
                            title="4. Public Reporting & Action"
                            description="Verified reports are published on our 'Wall of Shame/Fame'. We escalate critical cases to relevant authorities (like the CIAA) and media partners to ensure action is taken."
                        />
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="bg-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-extrabold text-gray-900">Ready to Make a Difference?</h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Your information can shine a light on corruption and help build a more transparent Nepal.
                    </p>
                    <div className="mt-8">
                        <Link
                            href="/(action)/satya-tathya/submit"
                            className="inline-flex items-center justify-center px-10 py-4 border border-transparent text-lg font-medium rounded-full shadow-lg text-white bg-red-600 hover:bg-red-700"
                        >
                            File a Secure Report Now
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
