"use client";
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Bell, CheckCheck } from 'lucide-react';

const NotificationsPage = () => {
    const [notifications, setNotifications] = useState([
        { id: 1, type: 'approval', message: 'Your report "Road Construction Quality Analysis" has been approved.', time: '2 hours ago', read: false },
        { id: 2, type: 'tender', message: 'A new tender matching your interests has been published: "Highway Upgrade Project".', time: '1 day ago', read: false },
        { id: 3, type: 'profile', message: 'Your profile information has been updated successfully.', time: '3 days ago', read: true },
        { id: 4, type: 'welcome', message: 'Welcome to ThirdEye! Complete your profile to get started.', time: '1 week ago', read: true },
    ]);

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const getIconForType = (type: string) => {
        switch (type) {
            case 'approval':
                return <CheckCheck className="h-6 w-6 text-green-500" />;
            case 'tender':
                return <Bell className="h-6 w-6 text-blue-500" />;
            case 'profile':
                return <Bell className="h-6 w-6 text-slate-500" />;
            default:
                return <Bell className="h-6 w-6 text-slate-500" />;
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Notifications</h1>
                    <p className="text-slate-500">Stay updated with the latest alerts and messages.</p>
                </div>
                <button onClick={markAllAsRead} className="inline-flex items-center justify-center px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors">
                    <CheckCheck className="h-5 w-5 mr-2" />
                    Mark all as read
                </button>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>All Notifications</CardTitle>
                    <CardDescription>Here is a list of your recent notifications.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="divide-y divide-slate-200">
                        {notifications.map(notification => (
                            <li key={notification.id} className={`flex items-start p-4 ${!notification.read ? 'bg-slate-50' : 'bg-white'} hover:bg-slate-100 transition-colors`}>
                                <div className="mr-4 mt-1">
                                    {getIconForType(notification.type)}
                                </div>
                                <div className="flex-grow">
                                    <p className={`text-sm ${!notification.read ? 'font-semibold text-slate-800' : 'text-slate-600'}`}>{notification.message}</p>
                                    <p className="text-xs text-slate-500 mt-1">{notification.time}</p>
                                </div>
                                {!notification.read && (
                                    <div className="h-2 w-2 rounded-full bg-blue-500 self-center ml-4"></div>
                                )}
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
};

export default NotificationsPage;
