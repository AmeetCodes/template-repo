"use client";
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import Image from 'next/image';
import { Check, X } from 'lucide-react';

const AdminModerationPage = () => {
    const [contentToModerate, setContentToModerate] = useState([
        { id: 'M001', type: 'photo', user: 'user1', date: '2023-11-20', content: '/image.png', caption: 'Photo of a pothole submitted with report C-005.' },
        { id: 'M002', type: 'comment', user: 'user2', date: '2023-11-19', content: 'This contractor is doing a terrible job!', context: 'Comment on Project P-003.' },
        { id: 'M003', type: 'photo', user: 'user3', date: '2023-11-18', content: '/file.svg', caption: 'Document related to tender T-010.' },
    ]);

    const handleApprove = (id: string) => {
        alert(`Content ${id} approved!`);
        setContentToModerate(contentToModerate.filter(item => item.id !== id));
    };

    const handleReject = (id: string) => {
        alert(`Content ${id} rejected!`);
        setContentToModerate(contentToModerate.filter(item => item.id !== id));
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Content Moderation</h1>
                <p className="text-slate-500">Review and moderate user-generated content.</p>
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>Pending Content</CardTitle>
                    <CardDescription>Review new photos and comments from users.</CardDescription>
                </CardHeader>
                <CardContent>
                    {contentToModerate.length === 0 ? (
                        <p className="text-slate-600">No content awaiting moderation.</p>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {contentToModerate.map(item => (
                                <div key={item.id} className="border border-slate-200 rounded-lg overflow-hidden shadow-sm">
                                    <div className="p-4 bg-slate-50 border-b border-slate-200">
                                        <p className="text-sm font-medium">Type: {item.type}</p>
                                        <p className="text-xs text-slate-500">By {item.user} on {item.date}</p>
                                    </div>
                                    <div className="p-4">
                                        {item.type === 'photo' && (
                                            <div className="mb-4">
                                                <Image src={item.content} alt={item.caption || "User submitted content"} width={200} height={150} className="rounded-md object-cover w-full h-auto" />
                                                {item.caption && <p className="text-sm text-slate-700 mt-2">{item.caption}</p>}
                                            </div>
                                        )}
                                        {item.type === 'comment' && (
                                            <div className="mb-4">
                                                <p className="text-sm text-slate-700 italic">"{item.content}"</p>
                                                {item.context && <p className="text-xs text-slate-500 mt-1">Context: {item.context}</p>}
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex justify-around p-4 border-t border-slate-200 bg-slate-50">
                                        <button
                                            onClick={() => handleApprove(item.id)}
                                            className="inline-flex items-center px-4 py-2 bg-green-600 text-white font-semibold rounded-md hover:bg-green-700 transition-colors"
                                        >
                                            <Check className="h-5 w-5 mr-2" /> Approve
                                        </button>
                                        <button
                                            onClick={() => handleReject(item.id)}
                                            className="inline-flex items-center px-4 py-2 bg-red-600 text-white font-semibold rounded-md hover:bg-red-700 transition-colors"
                                        >
                                            <X className="h-5 w-5 mr-2" /> Reject
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
};

export default AdminModerationPage;
