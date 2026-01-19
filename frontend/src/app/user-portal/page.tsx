'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@/components/ui/components';
import { api } from '@/lib/api';

export default function UserPortal() {
    const [auditLogs, setAuditLogs] = useState<any[]>([]);

    useEffect(() => {
        // Fetch audit trail
        api.audit.getTrail()
            .then(data => setAuditLogs(data))
            .catch(err => console.error("Failed to fetch audits", err));
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 p-8">
            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl font-bold mb-2">My Account & Privacy</h1>
                <p className="text-slate-600 mb-8">View your data access requests and privacy settings</p>

                {/* Account Info */}
                <Card className="mb-8">
                    <CardHeader>
                        <CardTitle>Account Information</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-sm text-slate-600">Username</p>
                                <p className="font-medium">user_demo_123</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-600">Subscription Status</p>
                                <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
                            </div>
                            <div>
                                <p className="text-sm text-slate-600">Registered Since</p>
                                <p className="font-medium">January 2025</p>
                            </div>
                            <div>
                                <p className="text-sm text-slate-600">Next Renewal</p>
                                <p className="font-medium">January 2027</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Government Access Requests */}
                <Card>
                    <CardHeader>
                        <CardTitle>Government Data Access Requests</CardTitle>
                        <p className="text-sm text-slate-600">Transparent record of all data requests by law enforcement</p>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            {auditLogs.length > 0 ? auditLogs.map((log: any) => (
                                <div key={log.id} className="border rounded-lg p-4 bg-white">
                                    <div className="flex justify-between items-start mb-3">
                                        <div>
                                            <p className="font-bold text-gray-800">ACTION: {log.action}</p>
                                            <p className="text-sm text-slate-600">Role: {log.actor_role}</p>
                                            <p className="text-xs text-slate-400 mt-1">{new Date(log.created_at).toLocaleString()}</p>
                                        </div>
                                        {log.blockchain_hash && (
                                            <Badge className="bg-purple-100 text-purple-800 border-purple-200">
                                                Verified on Blockchain
                                            </Badge>
                                        )}
                                    </div>
                                    <p className="text-sm text-slate-700">{log.description}</p>
                                    {log.blockchain_hash && (
                                        <div className="mt-2 text-xs font-mono bg-slate-100 p-2 rounded truncate text-slate-500">
                                            Tx: {log.blockchain_hash}
                                        </div>
                                    )}
                                </div>
                            )) : (
                                <p className="text-center text-slate-500 py-4">No audit logs found yet.</p>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Privacy Settings */}
                <Card className="mt-8">
                    <CardHeader>
                        <CardTitle>Privacy & Data</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                                <div>
                                    <p className="font-medium">Data Retention Policy</p>
                                    <p className="text-sm text-slate-600">Session logs deleted after 180 days</p>
                                </div>
                                <Button variant="outline" size="sm">Learn More</Button>
                            </div>
                            <div className="flex justify-between items-center p-4 bg-slate-50 rounded-lg">
                                <div>
                                    <p className="font-medium">Download My Data</p>
                                    <p className="text-sm text-slate-600">GDPR-compliant data export</p>
                                </div>
                                <Button variant="outline" size="sm">Export</Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
