"use client";
import React, { useState } from 'react';
import { Shield, CheckCircle, XCircle, Clock, Search, ChevronDown } from 'lucide-react';
import AnonAvatar from '@/app/components/AnonymousAvatar';
import { StatusBadgeProps } from '@/app/components/StatusBadge';
import StatusBadge from '@/app/components/StatusBadge';

// --- Mock Data ---
const mockReports = [
    {
        id: 'SATYA-F4B3C1A9',
        title: 'Substandard Materials in Road Construction',
        location: 'Ward 12, Pokhara, Gandaki',
        status: 'Verified & Action Taken',
        category: 'Infrastructure',
        submitted: '2024-06-15',
        summary: 'A citizen report, backed by photographic evidence, revealed that a contractor was using a lower grade of asphalt than specified in the tender for the new Lakeside-Pame road. The report was verified by the municipal engineering department, leading to a halt in construction and a penalty for the contractor.',
        isFame: true, // Fame for successful civic action
    },
    {
        id: 'SATYA-9D8E7F6A',
        title: 'Ghost Employee in Municipal Office',
        location: 'Janakpur, Madhesh',
        status: 'Under Investigation',
        category: 'Bureaucracy',
        submitted: '2024-07-01',
        summary: 'An anonymous tip alleged that a listed municipal staff member has not been seen at the office for over a year, yet continues to draw a salary. The Commission for the Investigation of Abuse of Authority (CIAA) has been notified and is investigating the claim.',
        isFame: false,
    },
    {
        id: 'SATYA-1A2B3C4D',
        title: 'Diversion of School Lunch Program Funds',
        location: 'Rural Municipality, Karnali',
        status: 'Pending Verification',
        category: 'Social Welfare',
        submitted: '2024-07-20',
        summary: 'A report claims that funds allocated for a primary school\'s daily lunch program are being systematically diverted by the school administration, resulting in poor quality and insufficient meals for students. Evidence submitted includes copies of alleged fake receipts.',
        isFame: false,
    },
    {
        id: 'SATYA-5E6F7G8H',
        title: 'Illegal Sand Mining in Riverbed',
        location: 'Banke, Lumbini',
        status: 'Verified & Cease Order Issued',
        category: 'Environment',
        submitted: '2024-05-30',
        summary: 'Local residents provided video evidence of unauthorized sand and gravel extraction from the Rapti riverbed at night. The District Coordination Committee verified the activity, which was outside the permitted zones, and issued an immediate cease and desist order.',
        isFame: true,
    },
    {
        id: 'SATYA-9I8J7K6L',
        title: 'Bribery Demanded for Building Permit',
        location: 'Kathmandu, Bagmati',
        status: 'Rejected',
        category: 'Bureaucracy',
        submitted: '2024-06-10',
        summary: 'A citizen claimed a municipal engineer demanded a bribe to approve a building permit. However, the submitted evidence was insufficient to establish a clear case, and the accused official had a documented history of rejecting the permit on valid technical grounds. The case was closed due to lack of actionable evidence.',
        isFame: false,
    },
];

// --- Sub-Component: Report Card ---
const ReportCard = ({ report }: { report: typeof mockReports[0] }) => (
    <div className={`bg-white rounded-2xl shadow-lg border-l-8 ${report.isFame ? 'border-teal-500' : 'border-red-500'} p-6 transition duration-300 hover:shadow-2xl hover:scale-[1.02]`}>
        <div className="flex justify-between items-start">
            <div className="grow">
                <p className="text-xs font-semibold text-gray-500">{report.category} · {report.location}</p>
                <h3 className="text-xl font-bold text-gray-900 mt-1">{report.title}</h3>
            </div>
            <StatusBadge status={report.status as StatusBadgeProps['status']} />
        </div>
        
        <p className="text-gray-700 mt-4 text-sm">
            {report.summary}
        </p>

        <div className="mt-5 pt-4 border-t border-gray-200 flex justify-between items-center">
            <div className="flex items-center">
                <AnonAvatar seed={report.id} />
                <div className="ml-3">
                    <p className="text-sm font-semibold text-gray-800">Anonymous Report</p>
                    <p className="text-xs text-gray-500">Submitted on {new Date(report.submitted).toLocaleDateString()}</p>
                </div>
            </div>
            <span className="text-xs font-mono text-gray-400">{report.id}</span>
        </div>
    </div>
);


// --- Main Page Component ---
export default function SatyaTathyaBoardPage() {
    const [filter, setFilter] = useState('all');
    const [sort, setSort] = useState('newest');

    const filteredAndSortedReports = mockReports
        .filter(report => {
            if (filter === 'all') return true;
            if (filter === 'fame') return report.isFame;
            if (filter === 'shame') return !report.isFame && report.status !== 'Rejected';
            if (filter === 'verified') return report.status.includes('Verified');
            if (filter === 'investigation') return report.status.includes('Investigation');
            return true;
        })
        .sort((a, b) => {
            if (sort === 'newest') return new Date(b.submitted).getTime() - new Date(a.submitted).getTime();
            if (sort === 'oldest') return new Date(a.submitted).getTime() - new Date(b.submitted).getTime();
            return 0;
        });

    return (
        <div className="min-h-screen bg-gray-100 py-10 sm:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <header className="text-center mb-12">
                    <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                        Wall of <span className="text-teal-500">Fame</span> & <span className="text-red-600">Shame</span>
                    </h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                        Publicly verified outcomes of anonymous reports from the SatyaTathya platform. Celebrating civic wins and highlighting persistent issues.
                    </p>
                </header>

                {/* Filters and Search */}
                <div className="sticky top-16 bg-gray-100/80 backdrop-blur-sm z-10 py-4 mb-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center bg-white rounded-full shadow-md px-4 py-2 w-full sm:w-auto">
                            <Search className="w-5 h-5 text-gray-400" />
                            <input 
                                type="text"
                                placeholder="Search by title or location..."
                                className="bg-transparent border-none focus:ring-0 w-full ml-2"
                            />
                        </div>
                        <div className="flex items-center space-x-4">
                            <div className="relative">
                                <select 
                                    onChange={(e) => setFilter(e.target.value)}
                                    className="appearance-none rounded-full py-2 pl-4 pr-10 font-semibold text-gray-700 bg-white shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    <option value="all">All Reports</option>
                                    <option value="fame">Wall of Fame</option>
                                    <option value="shame">Wall of Shame</option>
                                    <option value="verified">Verified</option>
                                    <option value="investigation">Under Investigation</option>
                                </select>
                                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                             <div className="relative">
                                <select 
                                    onChange={(e) => setSort(e.target.value)}
                                    className="appearance-none rounded-full py-2 pl-4 pr-10 font-semibold text-gray-700 bg-white shadow-sm border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500"
                                >
                                    <option value="newest">Newest First</option>
                                    <option value="oldest">Oldest First</option>
                                </select>
                                <ChevronDown className="w-5 h-5 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Reports Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {filteredAndSortedReports.map(report => (
                        <ReportCard key={report.id} report={report} />
                    ))}
                </div>

                {/* Load More Button */}
                <div className="text-center mt-12">
                    <button className="px-8 py-3 bg-green-600 text-white font-bold rounded-full shadow-lg hover:bg-green-700 transition duration-200 transform hover:scale-105">
                        Load More Reports
                    </button>
                </div>

            </div>
        </div>
    );
}
