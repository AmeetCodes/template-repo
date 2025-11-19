import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';

const AdminSettingsPage = () => {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Admin Settings</h1>
                <p className="text-slate-500">Configure global platform settings and admin accounts.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Platform Configuration</CardTitle>
                    <CardDescription>Adjust core settings for the ThirdEye platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>This page will allow configuration of site-wide parameters, such as budget categories, government offices, and other system-level settings.</p>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Admin Account Management</CardTitle>
                    <CardDescription>Manage administrator accounts and permissions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p>This section will allow creation, editing, and deletion of admin accounts, and management of their roles and access levels.</p>
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminSettingsPage;
