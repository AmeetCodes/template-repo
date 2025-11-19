import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/app/components/ui/card";
import { Shield, Users, AlertTriangle, FileText } from "lucide-react";
import Link from "next/link";

const AdminDashboardPage = () => {

    const pendingReports = [
        { id: 'C-001', title: 'Suspicious Over-budgeting in Road Project', user: 'anonymous', date: '2023-11-20' },
        { id: 'C-002', title: 'Delayed construction of school building', user: 'user123', date: '2023-11-19' },
        { id: 'C-003', title: 'Request for bribe by government official', user: 'anonymous', date: '2023-11-18' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                <p className="text-slate-500">Platform overview and moderation queue.</p>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Pending Reports</CardTitle>
                        <Shield className="h-5 w-5 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">12</div>
                        <p className="text-xs text-slate-500">Awaiting review</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">New Users This Week</CardTitle>
                        <Users className="h-5 w-5 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">+150</div>
                        <p className="text-xs text-slate-500">Growth from last week</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Delayed Projects</CardTitle>
                        <AlertTriangle className="h-5 w-5 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">8</div>
                        <p className="text-xs text-slate-500">Require immediate attention</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Active Contracts</CardTitle>
                        <FileText className="h-5 w-5 text-slate-500" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-3xl font-bold">256</div>
                        <p className="text-xs text-slate-500">Across all projects</p>
                    </CardContent>
                </Card>
            </div>

            {/* Moderation Queue */}
            <Card>
                <CardHeader>
                    <CardTitle>Moderation Queue</CardTitle>
                    <CardDescription>Newest corruption reports awaiting your review.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="overflow-x-auto">
                        <table className="min-w-full">
                            <thead className="bg-slate-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Report ID</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Submitted By</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-slate-200">
                                {pendingReports.map(report => (
                                    <tr key={report.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{report.id}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{report.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{report.user}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-700">{report.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <Link href={`/admin/reports/${report.id}`} className="text-green-600 hover:text-green-900">
                                                Review
                                            </Link>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
};

export default AdminDashboardPage;
