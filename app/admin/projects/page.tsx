import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';

const AdminProjectsPage = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Project Management (Bikas Ko Naksha)</h1>
                <p className="text-slate-500">Manage all ongoing and completed civic projects.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Projects</CardTitle>
                    <CardDescription>Details for project management will go here.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>This page will allow managing project details, updating status, and interacting with the GIS map for location and data overlays.</p>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminProjectsPage;
