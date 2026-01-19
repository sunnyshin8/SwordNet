'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { Button } from '@/components/ui/components';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield, Users, Activity, AlertTriangle, CheckCircle2, RefreshCw } from 'lucide-react';
import { motion } from 'framer-motion';

const defaultData = [
    { name: 'Mon', active: 4000, requests: 240 },
    { name: 'Tue', active: 3000, requests: 139 },
    { name: 'Wed', active: 2000, requests: 980 },
    { name: 'Thu', active: 2780, requests: 390 },
    { name: 'Fri', active: 1890, requests: 480 },
    { name: 'Sat', active: 2390, requests: 380 },
    { name: 'Sun', active: 3490, requests: 430 },
];

export default function ProviderDashboard() {
    const [requests, setRequests] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            // In a real app, this would be api.compliance.getRequests()
            // For MVP demo, we will simulate fetching from backend if backend returns empty or error
            // But let's try to just use valid mocked structure if API isn't fully ready with list endpoint
            // Assuming backend has GET /api/compliance/requests (which we didn't explicitly build list endpoint for)
            // We will default to some mock data that CAN be approved via API.
            setRequests([
                { id: 'REC-001', date: '2026-01-16', fir: 'FIR/DL/2026/012', type: 'KYC Lookup', status: 'Pending' },
                { id: 'REC-002', date: '2026-01-15', fir: 'FIR/MH/2026/998', type: 'Session Log', status: 'Approved' },
            ]);
        } catch (e) {
            console.error("Failed to fetch requests", e);
        } finally {
            setLoading(false);
        }
    };

    const approveRequest = async (id: string) => {
        try {
            await api.compliance.approveRequest(id);
            alert(`Request ${id} Approved & Logged on Blockchain!`);
            // Update local state to reflect change
            setRequests(prev => prev.map(r => r.id === id ? { ...r, status: 'Approved' } : r));
        } catch (e) {
            console.error(e);
            alert('Failed to approve request. Ensure Backend is running.');
        }
    };

    useEffect(() => {
        fetchRequests();
    }, []);

    return (
        <div className="min-h-screen bg-[hsl(var(--background))] p-8 text-white">
            <div className="max-w-7xl mx-auto space-y-8">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">VPN Provider Command Center</h1>
                        <p className="text-slate-400 mt-1">System Status: <span className="text-green-400 font-mono">OPERATIONAL</span></p>
                    </div>
                    <Button
                        variant="outline"
                        className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                        onClick={fetchRequests}
                    >
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} /> Refresh Data
                    </Button>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                    {[
                        { title: "Active Subs", value: "24,593", icon: Users, color: "text-blue-400" },
                        { title: "Compliance Reqs", value: "12", icon: Shield, color: "text-yellow-400" },
                        { title: "System Load", value: "42%", icon: Activity, color: "text-green-400" },
                        { title: "Security Alerts", value: "0", icon: AlertTriangle, color: "text-red-400" },
                    ].map((stat, i) => (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            key={i}
                            className="glass-panel p-6 rounded-2xl"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-slate-400 text-sm font-medium">{stat.title}</span>
                                <stat.icon className={`w-5 h-5 ${stat.color}`} />
                            </div>
                            <div className="text-3xl font-bold text-white">{stat.value}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Content Area */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Chart */}
                    <div className="lg:col-span-2 glass-panel p-6 rounded-2xl">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Activity className="w-5 h-5 text-cyan-500" />
                            Traffic & Request Volume
                        </h3>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={defaultData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                                    <XAxis dataKey="name" stroke="#94a3b8" />
                                    <YAxis stroke="#94a3b8" />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f1f5f9' }}
                                        itemStyle={{ color: '#f1f5f9' }}
                                    />
                                    <Line type="monotone" dataKey="active" stroke="#0ea5e9" strokeWidth={3} dot={{ r: 4, fill: '#0ea5e9' }} />
                                    <Line type="monotone" dataKey="requests" stroke="#a855f7" strokeWidth={3} dot={{ r: 4, fill: '#a855f7' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Recent Requests */}
                    <div className="glass-panel p-6 rounded-2xl">
                        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-yellow-500" />
                            Pending 69A Orders
                        </h3>
                        <div className="space-y-4">
                            {requests.map((req, i) => (
                                <div key={i} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-sm font-mono text-cyan-400">{req.fir}</span>
                                        <span className={`text-xs px-2 py-1 rounded-full ${req.status === 'Approved' ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                                            {req.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-slate-400 mb-3">{req.type} • {req.date}</p>

                                    {req.status !== 'Approved' && (
                                        <Button
                                            className="w-full bg-cyan-600 hover:bg-cyan-700 text-white h-8 text-xs"
                                            onClick={() => approveRequest(req.id)}
                                        >
                                            Approve & Commit to Chain
                                        </Button>
                                    )}
                                    {req.status === 'Approved' && (
                                        <div className="flex items-center justify-center gap-2 text-xs text-green-400 mt-2">
                                            <CheckCircle2 className="w-3 h-3" /> Committed to Blockchain
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
