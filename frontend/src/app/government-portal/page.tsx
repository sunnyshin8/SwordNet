'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Button, Input, Badge } from '@/components/ui/components';
import { api } from '@/lib/api';
import { Shield, Lock, FileText, CheckCircle2 } from 'lucide-react';
import { MeshGradientBackground } from '@/components/ui/MeshGradientBackground';

export default function GovernmentPortal() {
    const [formData, setFormData] = useState({
        firNumber: '',
        agentId: '',
        subscriberId: '',
        startDate: '',
        endDate: '',
        dataCategories: [] as string[],
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            // Mapping form data to API expected format
            const payload = {
                fir_number: formData.firNumber,
                agent_id: formData.agentId,
                subscriber_id: formData.subscriberId,
                start_date: new Date(formData.startDate).toISOString(),
                end_date: new Date(formData.endDate).toISOString(),
                legal_authority: "Indian Information Technology Act, 2000", // Defaulting for demo
                data_categories: ["KYC", "Session"] // Defaulting for demo
            };

            const result = await api.compliance.createRequest(payload);
            alert('Request Submitted! ID: ' + result.id);

            // In a real app we would clear form or redirect
        } catch (error) {
            console.error(error);
            alert('Error submitting request');
        }
    };

    return (
        <div className="min-h-screen bg-[#100f1c] text-white pt-24 pb-20 relative overflow-hidden">
            <MeshGradientBackground />

            <div className="relative z-10 max-w-6xl mx-auto px-6">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1c1b2e]/60 border border-white/10 backdrop-blur-md mb-6 shadow-lg">
                        <Shield className="w-5 h-5 text-[#6d4aff]" />
                        <span className="text-sm font-medium text-slate-300">Official Compliance Portal</span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-[#b4e0cf] to-[#6d4aff]">
                        CERT-In Investigation Request Portal
                    </h1>
                    <p className="text-lg text-slate-400 max-w-3xl mx-auto leading-relaxed">
                        Secure gateway for authorized government agencies to request user data in compliance with
                        <span className="text-white font-semibold"> Section 69 of the IT Act, 2000</span> and
                        <span className="text-white font-semibold"> CERT-In Cyber Security Directions (2022)</span>.
                    </p>
                </div>

                {/* Compliance Info Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                    <div className="bg-[#1c1b2e]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <FileText className="w-8 h-8 text-[#b4e0cf] mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Legal Authority Required</h3>
                        <p className="text-sm text-slate-400">All requests must be accompanied by a valid FIR number or judicial order under the Information Technology Act.</p>
                    </div>
                    <div className="bg-[#1c1b2e]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <Lock className="w-8 h-8 text-[#6d4aff] mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Blockchain Audit Trail</h3>
                        <p className="text-sm text-slate-400">Every request is logged on the Ethereum blockchain for immutable proof of access and transparency.</p>
                    </div>
                    <div className="bg-[#1c1b2e]/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <CheckCircle2 className="w-8 h-8 text-green-400 mb-4" />
                        <h3 className="text-lg font-bold text-white mb-2">Automated Verification</h3>
                        <p className="text-sm text-slate-400">System automatically verifies Agent ID and digital signatures before releasing encrypted KYC data.</p>
                    </div>
                </div>

                {/* Main Form Section */}
                <div className="grid lg:grid-cols-12 gap-8">
                    {/* Form Column */}
                    <div className="lg:col-span-8">
                        <Card className="bg-[#1c1b2e]/70 border-white/10 backdrop-blur-xl">
                            <CardHeader>
                                <CardTitle className="text-white text-xl">New Data Disclosure Request</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-300">FIR Number / Order ID</label>
                                            <Input
                                                placeholder="FIR/2026/XXXXX"
                                                value={formData.firNumber}
                                                onChange={(e) => setFormData({ ...formData, firNumber: e.target.value })}
                                                className="bg-[#0a0a0f]/50 border-white/10 text-white placeholder:text-slate-600 focus:border-[#6d4aff]/50"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-300">Authorized Agent ID</label>
                                            <Input
                                                placeholder="CERT-IN-XXXXX"
                                                value={formData.agentId}
                                                onChange={(e) => setFormData({ ...formData, agentId: e.target.value })}
                                                className="bg-[#0a0a0f]/50 border-white/10 text-white placeholder:text-slate-600 focus:border-[#6d4aff]/50"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-slate-300">Target Subscriber ID (VPN User)</label>
                                        <Input
                                            placeholder="SUB_XXXXX"
                                            value={formData.subscriberId}
                                            onChange={(e) => setFormData({ ...formData, subscriberId: e.target.value })}
                                            className="bg-[#0a0a0f]/50 border-white/10 text-white placeholder:text-slate-600 focus:border-[#6d4aff]/50"
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-300">Investigation Start Date</label>
                                            <Input
                                                type="date"
                                                value={formData.startDate}
                                                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                                                className="bg-[#0a0a0f]/50 border-white/10 text-white placeholder:text-slate-600 focus:border-[#6d4aff]/50 [color-scheme:dark]"
                                            />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-slate-300">Investigation End Date</label>
                                            <Input
                                                type="date"
                                                value={formData.endDate}
                                                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                                                className="bg-[#0a0a0f]/50 border-white/10 text-white placeholder:text-slate-600 focus:border-[#6d4aff]/50 [color-scheme:dark]"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-3 pt-4 border-t border-white/5">
                                        <label className="text-sm font-medium text-slate-300">Data Categories Required</label>
                                        <div className="grid grid-cols-2 gap-3">
                                            {['KYC Information', 'Session Logs', 'Activity Logs', 'DNS Records'].map((cat) => (
                                                <label key={cat} className="flex items-center space-x-3 p-3 rounded-lg bg-[#0a0a0f]/30 border border-white/5 hover:border-white/10 transition cursor-pointer">
                                                    <input type="checkbox" className="h-4 w-4 rounded border-gray-600 bg-transparent text-[#6d4aff] focus:ring-[#6d4aff] focus:ring-offset-0" />
                                                    <span className="text-sm text-slate-300">{cat}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>

                                    <Button className="w-full h-12 bg-gradient-to-r from-[#6d4aff] to-[#5835e0] hover:from-[#5835e0] hover:to-[#4a2bc2] text-white font-bold text-lg shadow-[0_0_20px_rgba(109,74,255,0.3)] transition-all" type="submit">
                                        Submit Compliance Request
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                    </div>

                    {/* History Column */}
                    <div className="lg:col-span-4">
                        <Card className="bg-[#1c1b2e]/70 border-white/10 backdrop-blur-xl h-full">
                            <CardHeader>
                                <CardTitle className="text-white text-xl">Recent Requests</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {[1, 2, 3].map((i) => (
                                        <div key={i} className="border border-white/5 rounded-xl p-4 bg-[#0a0a0f]/40 hover:bg-[#0a0a0f]/60 transition">
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <p className="font-mono text-sm text-[#b4e0cf]">FIR/2026/00{i}234</p>
                                                    <p className="text-xs text-slate-500 mt-1">Requested 2 days ago</p>
                                                </div>
                                                <Badge className={i === 1 ? 'bg-green-500/20 text-green-300 border-green-500/30' : i === 2 ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' : 'bg-blue-500/20 text-blue-300 border-blue-500/30'}>
                                                    {i === 1 ? 'Completed' : i === 2 ? 'Pending' : 'In Progress'}
                                                </Badge>
                                            </div>
                                            <Button variant="outline" size="sm" className="w-full mt-2 border-white/10 text-slate-300 hover:bg-white/5 hover:text-white text-xs h-8">
                                                View Blockchain Proof
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
