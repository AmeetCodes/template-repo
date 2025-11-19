"use client";
import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Eye, XCircle } from 'lucide-react';

type ReportStatus = 'New' | 'Under Investigation' | 'Resolved' | string;

interface Report {
    id: string;
    title: string;
    user: string;
    date: string;
    status: ReportStatus;
    description: string;
    photos: string[];
}

const AdminReportsPage = () => {
    const [reports, setReports] = useState<Report[]>([
        { id: 'C-001', title: 'Suspicious Over-budgeting in Road Project', user: 'anonymous', date: '2023-11-20', status: 'New', description: 'The local road construction project seems to be significantly over budget without clear justification. Materials seem substandard.', photos: ['/image.png'] },
        { id: 'C-002', title: 'Delayed construction of school building', user: 'user123', date: '2023-11-19', status: 'Under Investigation', description: 'The construction of the new school building in ward 5 has been delayed by over 6 months. No progress has been made recently.', photos: [] },
        { id: 'C-003', title: 'Request for bribe by government official', user: 'anonymous', date: '2023-11-18', status: 'Resolved', description: 'An official at the land registration office requested a bribe to process my application quickly.', photos: [] },
        { id: 'C-004', title: 'Ghost workers in municipal payroll', user: 'anonymous', date: '2023-11-17', status: 'New', description: 'I suspect there are employees on the municipal payroll who do not exist or do not perform any work.', photos: [] },
    ]);
    const [selectedReport, setSelectedReport] = useState<Report | null>(null);

    const getStatusBadge = (status: string) => {
        const baseClasses = "px-2.5 py-0.5 rounded-full text-xs font-medium";
        switch (status) {
            case 'New':
                return `${baseClasses} bg-blue-100 text-blue-800`;
            case 'Under Investigation':
                return `${baseClasses} bg-yellow-100 text-yellow-800`;
            case 'Resolved':
                return `${baseClasses} bg-green-100 text-green-800`;
            default:
                return `${baseClasses} bg-slate-100 text-slate-800`;
        }
    };

    const handleStatusChange = (id: string, newStatus: string) => {
        setReports(reports.map(report => report.id === id ? { ...report, status: newStatus } : report));
        // safely update selectedReport only if it matches and is not null
        setSelectedReport(prev => (prev && prev.id === id ? { ...prev, status: newStatus } : prev));
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Corruption Reports (SatyaTathya)</h1>
                <p className="text-slate-500">Manage and moderate citizen-submitted corruption reports.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Reports</CardTitle>
                    <CardDescription>Review, investigate, and update the status of submitted reports.</CardDescription>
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
                                        Submitted By
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Date
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Status
                                    </th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                                        Action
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
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                                            {report.user}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">
                                            {report.date}
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm">
                                            <span className={getStatusBadge(report.status)}>
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <button onClick={() => setSelectedReport(report)} className="text-green-600 hover:text-green-900 mr-4">
                                                <Eye className="h-5 w-5" />
                                            </button>
                                            <select
                                                value={report.status}
                                                onChange={(e) => handleStatusChange(report.id, e.target.value)}
                                                className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                                            >
                                                <option value="New">New</option>
                                                <option value="Under Investigation">Under Investigation</option>
                                                <option value="Resolved">Resolved</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>

            {selectedReport && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <Card className="w-full max-w-2xl">
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle>Report Details: {selectedReport.id}</CardTitle>
                            <button onClick={() => setSelectedReport(null)} className="text-slate-500 hover:text-slate-700">
                                <XCircle className="h-6 w-6" />
                            </button>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <p className="text-sm font-medium">Title: <span className="font-normal">{selectedReport.title}</span></p>
                            <p className="text-sm font-medium">Submitted By: <span className="font-normal">{selectedReport.user}</span></p>
                            <p className="text-sm font-medium">Date: <span className="font-normal">{selectedReport.date}</span></p>
                            <p className="text-sm font-medium">Status: <span className={getStatusBadge(selectedReport.status)}>{selectedReport.status}</span></p>
                            <p className="text-sm font-medium">Description: <span className="font-normal">{selectedReport.description}</span></p>
                            {selectedReport.photos && selectedReport.photos.length > 0 && (
                                <div>
                                    <p className="text-sm font-medium mb-2">Attached Photos:</p>
                                    <div className="flex space-x-2">
                                        {selectedReport.photos.map((photo, index) => (
                                            <Image key={index} src={photo} alt={`Report photo ${index + 1}`} width={100} height={100} className="rounded-md object-cover" />
                                        ))}
                                    </div>
                                </div>
                            )}
                            <div className="flex justify-end space-x-2">
                                <select
                                    value={selectedReport.status}
                                    onChange={(e) => handleStatusChange(selectedReport.id, e.target.value)}
                                    className="mt-1 block pl-3 pr-10 py-2 text-base border-slate-300 focus:outline-none focus:ring-green-500 focus:border-green-500 sm:text-sm rounded-md"
                                >
                                    <option value="New">New</option>
                                    <option value="Under Investigation">Under Investigation</option>
                                    <option value="Resolved">Resolved</option>
                                </select>
                                <button onClick={() => alert('Report assigned!')} className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                    Assign to Investigator
                                </button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default AdminReportsPage;
