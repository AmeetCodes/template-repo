import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { DollarSign, FileText, TrendingUp, Search, PlusCircle, Bell, CheckCircle, Clock, XCircle, Loader } from "lucide-react";
import Link from "next/link";
import React from "react"; // Added React import

// Mock Auth Hook (assuming this is used elsewhere)
const useAuth = () => ({
    userId: 'Citizen-ID-884A',
    isLoggedIn: true,
});

// Define the Report type for TypeScript
interface Report {
    id: string;
    description: string;
    status: 'pending_verification' | 'verified' | 'rejected';
    submissionDate: string;
    category: string;
    timeline: { step: string; date: string }[];
}

// Mock Report Data (assuming this is used elsewhere)
const mockReports: Report[] = [
    {
        id: '884A-CASE-001',
        description: 'Bribery demand by municipality staff for permit renewal.',
        status: 'verified',
        submissionDate: '2024-10-25',
        category: 'Bribery',
        timeline: [{ step: 'Submitted', date: '2024-10-25' }, { step: 'Review in Progress', date: '2024-10-26' }, { step: 'Evidence Verified', date: '2024-10-30' }],
    },
    {
        id: '884A-CASE-002',
        description: 'Substandard materials used in the new village road construction.',
        status: 'pending_verification',
        submissionDate: '2024-11-01',
        category: 'Substandard Material',
        timeline: [{ step: 'Submitted', date: '2024-11-01' }, { step: 'Awaiting Ground-Truthing', date: '2024-11-02' }],
    },
    {
        id: '884A-CASE-003',
        description: 'Ghost project: Budget allocated for a non-existent school building.',
        status: 'rejected',
        submissionDate: '2024-11-05',
        category: 'Ghost Project',
        timeline: [{ step: 'Submitted', date: '2024-11-05' }, { step: 'Review Complete', date: '2024-11-07' }, { step: 'Rejected (Duplicate)', date: '2024-11-07' }],
    },
    {
        id: '884A-CASE-004',
        description: 'Nepotism in tender award for the local park renovation.',
        status: 'verified',
        submissionDate: '2024-11-10',
        category: 'Nepotism',
        timeline: [{ step: 'Submitted', date: '2024-11-10' }, { step: 'External Audit Triggered', date: '2024-11-15' }, { step: 'Officially Verified', date: '2024-11-20' }],
    },
];

// Utility Component: StatusBadge
const StatusBadge: React.FC<{ status: Report['status'] }> = ({ status }) => {
    let colorClass = '';
    let text = '';
    let icon;
    switch (status) {
        case 'verified':
            colorClass = 'bg-green-100 text-green-800';
            text = 'Verified';
            icon = <CheckCircle className="h-3 w-3" />;
            break;
        case 'pending_verification':
            colorClass = 'bg-yellow-100 text-yellow-800 animate-pulse';
            text = 'Pending';
            icon = <Clock className="h-3 w-3" />;
            break;
        case 'rejected':
            colorClass = 'bg-red-100 text-red-800';
            text = 'Rejected';
            icon = <XCircle className="h-3 w-3" />;
            break;
        default:
            colorClass = 'bg-gray-100 text-gray-800';
            text = 'Unknown';
            icon = null;
    }
    return (
        <span className={`inline-flex items-center px-3 py-1 text-xs font-medium rounded-full ${colorClass}`}>
            {icon && <span className="mr-1">{icon}</span>}
            {text}
        </span>
    );
};

// Component: Impact Summary Card
const ImpactSummaryCard: React.FC<{ title: string; value: number; accentColor: string; isSuccess?: boolean }> = ({ title, value, accentColor, isSuccess = false }) => (
    <Card className="p-6 rounded-xl shadow-md border-t-4" style={{ borderColor: accentColor }}>
        <p className="text-4xl font-extrabold text-gray-900">{value}</p>
        <p className="text-gray-500 mt-2 text-sm font-medium uppercase tracking-wider">{title}</p>
        {isSuccess && <StatusBadge status="verified" />}
    </Card>
);

const DashboardOverviewPage: React.FC = () => {
    const { userId } = useAuth();

    // Calculate mock stats
    const reportsSubmitted = mockReports.length;
    const reportsVerified = mockReports.filter(r => r.status === 'verified').length;
    const projectsVerified = 5;
    const pendingAction = mockReports.filter(r => r.status === 'pending_verification').length;

    // Get recent activity (last 3 reports)
    const recentReports = mockReports.slice(-3).reverse();

    return (
        <div className="space-y-10">
            <h1 className="text-4xl font-extrabold text-gray-900">
                Welcome Back, Citizen!
            </h1>
            <p className="text-xl text-gray-700">
                Your Anonymous ID: <span className="font-mono text-green-600 bg-gray-100 p-1 rounded">{userId}</span>
            </p>

            {/* Impact Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                <ImpactSummaryCard title="Reports Submitted" value={reportsSubmitted} accentColor="#3B82F6" /> {/* Blue */}
                <ImpactSummaryCard title="Reports Verified" value={reportsVerified} accentColor="#10B981" isSuccess={true} /> {/* Green */}
                <ImpactSummaryCard title="Projects Verified (Ground-Truth)" value={projectsVerified} accentColor="#F59E0B" /> {/* Yellow */}
                <ImpactSummaryCard title="Pending Review" value={pendingAction} accentColor="#EF4444" /> {/* Red */}
            </div>

            {/* Recent Activity Section */}
            <div className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-900 border-b border-gray-200 pb-3">Recent Activity</h2>
                <div className="space-y-4">
                    {recentReports.map((report) => (
                        <div
                            key={report.id}
                            className="bg-white p-5 rounded-xl shadow-md flex justify-between items-center transition hover:bg-gray-50 cursor-pointer"
                        >
                            <div>
                                <p className="text-lg font-semibold text-gray-800">
                                    Case Key: <span className="text-green-600 font-mono text-sm">{report.id}</span>
                                </p>
                                <p className="text-sm text-gray-600 italic mt-1">{report.description}</p>
                            </div>
                            <div className="flex items-center space-x-4">
                                <StatusBadge status={report.status} />
                                <span className="text-xs text-gray-500 hidden sm:block">{report.submissionDate}</span>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="flex justify-end">
                    <Link href="/dashboard/my-reports" className="text-green-600 hover:text-green-800 transition duration-150">
                        View All Reports &rarr;
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default DashboardOverviewPage;