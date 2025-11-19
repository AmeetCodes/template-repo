import { PlusCircle, Search, CheckCircle, Clock, XCircle, Loader } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';

const MyReportsPage = () => {
    // Dummy data for reports
    const reports = [
        { id: 'R001', title: 'Road Construction Quality Analysis', status: 'Pending Review', date: '2023-10-26' },
        { id: 'R002', title: 'Bridge Maintenance Irregularities', status: 'Approved', date: '2023-09-15' },
        { id: 'R003', title: 'School Building Safety Inspection', status: 'Rejected', date: '2023-11-01' },
        { id: 'R004', title: 'Water Supply Project Delay', status: 'In Progress', date: '2023-10-10' },
        { id: 'R005', title: 'Healthcare Facility Equipment Shortage', status: 'Pending Review', date: '2023-08-20' },
    ];

    const getStatusBadge = (status: string) => {
        const baseClasses = "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium space-x-1";
        let icon;
        let colorClasses;

        switch (status) {
            case 'Approved':
                icon = <CheckCircle className="h-3 w-3" />;
                colorClasses = 'bg-green-100 text-green-800';
                break;
            case 'Pending Review':
                icon = <Clock className="h-3 w-3" />;
                colorClasses = 'bg-yellow-100 text-yellow-800';
                break;
            case 'Rejected':
                icon = <XCircle className="h-3 w-3" />;
                colorClasses = 'bg-red-100 text-red-800';
                break;
            case 'In Progress':
                icon = <Loader className="h-3 w-3 animate-spin" />;
                colorClasses = 'bg-blue-100 text-blue-800';
                break;
            default:
                icon = null;
                colorClasses = 'bg-slate-100 text-slate-800';
        }
        return (
            <span className={`${baseClasses} ${colorClasses}`}>
                {icon}
                <span>{status}</span>
            </span>
        );
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">My Reports</h1>
                    <p className="text-slate-500">Track and manage all your submitted reports.</p>
                </div>
                <Link href="/satya-tathya/submit" className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors">
                    <PlusCircle className="h-5 w-5 mr-2" />
                    Create New Report
                </Link>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle>Your Submissions</CardTitle>
                            <CardDescription>A list of all reports you have submitted.</CardDescription>
                        </div>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                            <input type="text" placeholder="Search reports..." className="pl-10 pr-4 py-2 border border-slate-300 rounded-lg w-64" />
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-slate-200">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Report ID
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Title
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Date Submitted
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {reports.map((report) => (
                                    <tr key={report.id} className="hover:bg-slate-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                                            {report.id}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                                            {report.title}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            {getStatusBadge(report.status)}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                                            {report.date}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default MyReportsPage;
