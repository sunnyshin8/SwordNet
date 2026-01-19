'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Shield, Globe, Lock, CheckCircle2, Server, Activity, ArrowRight, Menu, Power, ChevronDown } from 'lucide-react';
import Image from 'next/image';
import { WorldMapAnimation } from '@/components/ui/WorldMapAnimation';
import { MeshGradientBackground } from '@/components/ui/MeshGradientBackground';

export default function Home() {
    return (
        <main className="min-h-screen bg-[#100f1c] relative overflow-hidden flex flex-col items-center">



            {/* 2. Scrollable Container */}
            <div className="w-full relative z-10 flex flex-col">

                {/* HERO SECTION (Screen 1) - with World Map */}
                <section className="relative w-full min-h-[110vh] flex flex-col items-center justify-center overflow-x-hidden pb-20">

                    {/* Fixed World Map Background - Only visible here */}
                    <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2e2a5b_0%,_#0a0a0f_90%)] opacity-30" />
                        <div className="absolute inset-0 w-full h-full mix-blend-screen opacity-100">
                            <div className="relative w-full h-full">
                                <Image
                                    src="/world_map.png"
                                    alt="World Map"
                                    fill
                                    className="object-cover object-center scale-125 opacity-80"
                                    priority
                                    quality={100}
                                />
                                <WorldMapAnimation />
                            </div>
                        </div>
                        {/* Vignette reduced for brightness */}
                        {/* Vignette reduced for brightness */}
                        <div className="absolute inset-0 bg-[radial-gradient(transparent_0%,_#0a0a0f_90%)] z-10 pointer-events-none" />

                        {/* Text Obscuring Overlay - Decorative Network Status Bar */}
                        <div className="absolute top-[35%] left-1/2 transform -translate-x-1/2 z-50 flex flex-col items-center pointer-events-none">
                            {/* Large blur patch to cover background text - Increased size and opacity */}
                            <div className="absolute w-[900px] h-[350px] bg-[#0a0a0f] blur-3xl opacity-100 rounded-full" />
                            <div className="absolute w-[700px] h-[250px] bg-gradient-to-r from-[#100f1c] via-[#2e2a5b] to-[#100f1c] blur-2xl opacity-95 rounded-full" />

                            {/* Decorative Element on top */}
                            <div className="relative flex items-center gap-4 px-8 py-3 rounded-full bg-[#1c1b2e]/90 backdrop-blur-3xl border border-[#6d4aff]/30 shadow-[0_0_50px_rgba(109,74,255,0.3)] hover:scale-105 transition-transform cursor-default pointer-events-auto">
                                <div className="relative flex items-center justify-center">
                                    <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                                    <div className="absolute inset-0 w-3 h-3 rounded-full bg-green-500 animate-ping opacity-75" />
                                </div>
                                <div className="flex flex-col text-left">
                                    <span className="text-[10px] font-bold text-[#6d4aff] uppercase tracking-[0.2em] leading-none mb-1">SwordNet Secure</span>
                                    <span className="text-sm font-bold text-white tracking-wide leading-none text-shadow-sm">Global Audit Active</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Hero Content */}
                    <div className="relative z-20 w-full max-w-7xl px-6 pt-20 text-center flex flex-col items-center">

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-8 relative"
                        >
                            {/* Enhanced Hero Text Container */}
                            <div className="bg-[#1c1b2e]/70 backdrop-blur-2xl border border-white/20 rounded-[2rem] p-10 md:p-14 shadow-[0_8px_48px_rgba(0,0,0,0.3)] relative overflow-hidden group hover:border-[#6d4aff]/40 transition-all duration-500">
                                {/* Animated gradient background */}
                                <div className="absolute inset-0 bg-gradient-to-br from-[#6d4aff]/20 via-transparent to-[#b4e0cf]/10 opacity-60 pointer-events-none" />
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_rgba(109,74,255,0.15),transparent_50%)] pointer-events-none" />

                                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 leading-tight relative z-10 drop-shadow-lg">
                                    India's First <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6d4aff] via-[#8b6aff] to-[#b4e0cf] animate-gradient">Compliance-Ready</span> VPN
                                </h1>
                                <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto leading-relaxed relative z-10">
                                    Zero-knowledge privacy meets regulatory transparency. <br className="hidden md:block" />Built for Indian users who demand both.
                                </p>

                                {/* Decorative corner accents */}
                                <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-[#6d4aff]/30 rounded-tl-[2rem]" />
                                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-[#b4e0cf]/30 rounded-br-[2rem]" />
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="flex flex-col sm:flex-row gap-4 mb-20"
                        >
                            <Link href="/provider-dashboard">
                                <button className="h-14 px-8 rounded-full bg-[#6d4aff] hover:bg-[#5835e0] text-lg font-bold text-white shadow-[0_0_30px_-5px_rgba(109,74,255,0.4)] transition-all">
                                    View Provider Dashboard
                                </button>
                            </Link>
                            <Link href="/government-portal">
                                <button className="h-14 px-8 rounded-full border border-[#6d4aff]/30 text-[#b4e0cf] hover:bg-[#6d4aff]/10 text-lg font-bold transition-all">
                                    Government Portal
                                </button>
                            </Link>
                        </motion.div>

                        {/* Phone Mockup - SMALLER, MORE CENTRIC, BRIGHTER */}
                        <div className="relative w-[300px] h-[600px] bg-[#151425] rounded-[3rem] border-[4px] border-[#6d4aff] shadow-[0_0_80px_-20px_rgba(109,74,255,0.8)] mx-auto overflow-hidden ring-4 ring-[#b4e0cf]/50 transform translate-y-4 group hover:scale-[1.02] transition-transform duration-500 z-30">
                            {/* Glowing Backlight Effect */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-[#6d4aff]/40 via-transparent to-[#b4e0cf]/40 opacity-70 pointer-events-none" />

                            {/* Notch */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#0a0a0f] rounded-b-2xl z-50 flex items-center justify-center gap-3 border-b border-x border-[#ffffff]/10">
                                <div className="w-12 h-1 bg-[#2e2d4d] rounded-full opacity-50"></div>
                            </div>
                            {/* Status Bar */}
                            <div className="absolute top-2.5 w-full px-6 flex justify-between text-[10px] text-white font-semibold z-40 tracking-wide">
                                <span>9:41</span>
                                <div className="flex gap-1.5 items-center">
                                    <Activity className="w-3 h-3 text-[#b4e0cf]" />
                                    <div className="w-3 h-3 bg-white rounded-full opacity-90 shadow-sm" />
                                    <div className="w-3.5 h-2 bg-white rounded-[2px] opacity-90 shadow-sm" />
                                </div>
                            </div>

                            {/* App Interface - BRIGHTER & MORE COLORFUL */}
                            <div className="w-full h-full bg-gradient-to-b from-[#2e2a5b] via-[#1c1b2e] to-[#0a0a0f] relative flex flex-col">

                                {/* Header */}
                                <div className="pt-12 px-6 pb-4 flex justify-between items-center z-20">
                                    <div className="p-2 bg-white/10 rounded-full backdrop-blur-md border border-white/10 hover:bg-white/20 transition">
                                        <Menu className="w-4 h-4 text-white" />
                                    </div>
                                    <span className="font-bold text-white tracking-widest text-sm drop-shadow-[0_0_5px_rgba(109,74,255,0.8)]">SWORDNET</span>
                                    <div className="w-8 h-8 bg-gradient-to-br from-[#6d4aff] to-[#00d4ff] rounded-full flex items-center justify-center text-xs font-bold text-white shadow-[0_0_15px_rgba(0,212,255,0.5)] border border-white/20">P</div>
                                </div>

                                {/* Connection UI */}
                                <div className="flex-1 flex flex-col items-center justify-center relative z-10">
                                    {/* Animated Rings - Much Brighter */}
                                    <div className="absolute w-64 h-64 border-2 border-[#6d4aff]/40 rounded-full animate-[spin_10s_linear_infinite] shadow-[0_0_20px_rgba(109,74,255,0.2)]" />
                                    <div className="absolute w-52 h-52 border-2 border-[#b4e0cf]/30 rounded-full animate-[spin_8s_linear_infinite_reverse] shadow-[0_0_20px_rgba(180,224,207,0.2)]" />
                                    <div className="absolute w-72 h-72 bg-[#6d4aff]/10 rounded-full blur-2xl animate-pulse" />

                                    {/* Connect Button - Centerpiece */}
                                    <div className="w-40 h-40 rounded-full bg-[#1c1b2e] shadow-[inset_0_4px_20px_rgba(0,0,0,0.5),0_0_40px_rgba(109,74,255,0.4)] border-2 border-white/10 flex items-center justify-center group cursor-pointer relative z-20 overflow-hidden">
                                        <div className="absolute inset-0 bg-gradient-to-br from-[#6d4aff] to-[#00d4ff] opacity-0 group-hover:opacity-20 transition-opacity duration-500" />

                                        <div className="flex flex-col items-center z-10">
                                            <Power className="w-8 h-8 text-[#00d4ff] mb-1 group-hover:text-white group-hover:drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] transition-all duration-300" />
                                            <span className="text-white text-[9px] font-bold tracking-[0.2em] group-hover:text-[#b4e0cf] transition-colors">CONNECT</span>
                                        </div>
                                    </div>

                                    <div className="mt-8 text-center">
                                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#1c1b2e]/80 border border-[#ef4444]/50 mb-2 shadow-[0_0_15px_rgba(239,68,68,0.2)]">
                                            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                                            <span className="text-red-400 text-[10px] font-bold uppercase tracking-wider">Unprotected</span>
                                        </div>
                                        <div className="text-[#b4e0cf] text-[10px] font-mono opacity-80">IP: 104.22.15.1 · Exposed</div>
                                    </div>
                                </div>

                                {/* Bottom Card - Floating Grid */}
                                <div className="mx-5 mb-8 p-4 bg-[#1e1d32]/90 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl relative overflow-hidden group">
                                    <div className="absolute inset-0 bg-gradient-to-r from-[#6d4aff]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                                    <div className="flex justify-between items-center mb-3 relative z-10">
                                        <div className="flex flex-col">
                                            <span className="text-[#8f9099] text-[9px] font-bold uppercase tracking-wider mb-0.5">Quick Connect</span>
                                            <span className="text-white font-bold text-xs">Optimal Location</span>
                                        </div>
                                        <div className="w-7 h-7 rounded-full bg-[#2e2d4d] flex items-center justify-center border border-white/5">
                                            <ChevronDown className="w-3.5 h-3.5 text-white" />
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 relative z-10 p-2.5 bg-[#151425] rounded-xl border border-white/5 shadow-inner">
                                        <div className="w-8 h-8 bg-gradient-to-br from-[#138808] via-white to-[#FF9933] rounded-full flex items-center justify-center text-sm shadow-md border border-white/10 opacity-90"></div>
                                        <div className="text-left flex-1">
                                            <div className="text-white text-xs font-bold flex items-center gap-2">
                                                India
                                                <span className="text-[8px] bg-[#6d4aff] px-1.5 rounded text-white font-bold h-3.5 flex items-center shadow-sm">FAST</span>
                                            </div>
                                            <div className="text-[#8f9099] text-[9px]">Mumbai #42 · 12ms</div>
                                        </div>
                                        <div className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.8)]"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* FEATURES SECTION (Screen 2) - Enhanced Containers */}
                <section id="features" className="relative w-full py-32 bg-gradient-to-b from-[#100f1c] via-[#1a1828] to-[#100f1c] overflow-hidden">
                    <MeshGradientBackground />

                    <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
                        {/* Section Header with Container */}
                        <div className="text-center mb-20">
                            <div className="inline-block bg-[#1c1b2e]/60 backdrop-blur-xl border border-white/20 rounded-2xl px-8 py-6 shadow-[0_8px_32px_rgba(0,0,0,0.3)] mb-8">
                                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                                    Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6d4aff] to-[#8b6aff]">Compliance</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#b4e0cf] to-[#8fd4ba]">Privacy</span>
                                </h2>
                                <p className="text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
                                    SwordNet combines zero-knowledge architecture with blockchain-verified compliance,
                                    ensuring your privacy while meeting Indian regulatory requirements.
                                </p>
                            </div>
                        </div>

                        {/* Enhanced Feature Cards Grid */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                            {/* Blockchain Audit Trail */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6d4aff] to-[#b4e0cf] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <div className="relative bg-[#1c1b2e]/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-[#6d4aff]/60 transition-all group shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgba(109,74,255,0.25)] hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6d4aff] to-[#b4e0cf] rounded-t-3xl" />
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#6d4aff]/30 to-[#6d4aff]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#6d4aff] group-hover:to-[#5835e0] transition-all duration-300 shadow-lg">
                                        <Shield className="w-8 h-8 text-[#6d4aff] group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#b4e0cf] transition-colors">Blockchain Audit Trail</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Every government request is logged on Ethereum blockchain. Immutable, transparent, and publicly verifiable compliance records.
                                    </p>
                                </div>
                            </div>

                            {/* Zero-Knowledge Architecture */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#b4e0cf] to-[#6d4aff] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <div className="relative bg-[#1c1b2e]/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-[#b4e0cf]/60 transition-all group shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgba(180,224,207,0.25)] hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#b4e0cf] to-[#ffffff] rounded-t-3xl" />
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#b4e0cf]/30 to-[#b4e0cf]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#b4e0cf] group-hover:to-[#8fd4ba] transition-all duration-300 shadow-lg">
                                        <Lock className="w-8 h-8 text-[#b4e0cf] group-hover:text-[#1c1b2e] transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#b4e0cf] transition-colors">Zero-Knowledge Privacy</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Your real IP is never permanently logged. We can't track what you can't store. Privacy by design, not by promise.
                                    </p>
                                </div>
                            </div>

                            {/* 180-Day Auto-Purge */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6d4aff] to-[#b4e0cf] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <div className="relative bg-[#1c1b2e]/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-[#6d4aff]/60 transition-all group shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgba(109,74,255,0.25)] hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6d4aff] to-[#b4e0cf] rounded-t-3xl" />
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#6d4aff]/30 to-[#6d4aff]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#6d4aff] group-hover:to-[#5835e0] transition-all duration-300 shadow-lg">
                                        <CheckCircle2 className="w-8 h-8 text-[#6d4aff] group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#b4e0cf] transition-colors">180-Day Auto-Purge</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Session metadata automatically deleted after 180 days. No manual intervention needed. Your data expires, guaranteed.
                                    </p>
                                </div>
                            </div>

                            {/* 5-Year KYC Vault */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#b4e0cf] to-[#6d4aff] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <div className="relative bg-[#1c1b2e]/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-[#b4e0cf]/60 transition-all group shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgba(180,224,207,0.25)] hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#b4e0cf] to-[#ffffff] rounded-t-3xl" />
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#b4e0cf]/30 to-[#b4e0cf]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#b4e0cf] group-hover:to-[#8fd4ba] transition-all duration-300 shadow-lg">
                                        <Shield className="w-8 h-8 text-[#b4e0cf] group-hover:text-[#1c1b2e] transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#b4e0cf] transition-colors">5-Year KYC Vault</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        AES-256 encrypted identity storage. Compliant with Indian regulations while keeping your data secure from breaches.
                                    </p>
                                </div>
                            </div>

                            {/* Government Transparency */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6d4aff] to-[#b4e0cf] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <div className="relative bg-[#1c1b2e]/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-[#6d4aff]/60 transition-all group shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgba(109,74,255,0.25)] hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#6d4aff] to-[#b4e0cf] rounded-t-3xl" />
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#6d4aff]/30 to-[#6d4aff]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#6d4aff] group-hover:to-[#5835e0] transition-all duration-300 shadow-lg">
                                        <CheckCircle2 className="w-8 h-8 text-[#6d4aff] group-hover:text-white transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#b4e0cf] transition-colors">Government Transparency</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        Public audit trail for all compliance requests. Users get notified when authorities access their data. Full transparency.
                                    </p>
                                </div>
                            </div>

                            {/* AES-256 Encryption */}
                            <div className="relative group">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#b4e0cf] to-[#6d4aff] rounded-3xl opacity-20 group-hover:opacity-40 blur transition duration-500"></div>
                                <div className="relative bg-[#1c1b2e]/80 backdrop-blur-2xl border border-white/20 rounded-3xl p-8 hover:border-[#b4e0cf]/60 transition-all group shadow-[0_8px_32px_rgba(0,0,0,0.2)] hover:shadow-[0_16px_48px_rgba(180,224,207,0.25)] hover:-translate-y-1 duration-300">
                                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#b4e0cf] to-[#ffffff] rounded-t-3xl" />
                                    <div className="w-16 h-16 bg-gradient-to-br from-[#b4e0cf]/30 to-[#b4e0cf]/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-[#b4e0cf] group-hover:to-[#8fd4ba] transition-all duration-300 shadow-lg">
                                        <Lock className="w-8 h-8 text-[#b4e0cf] group-hover:text-[#1c1b2e] transition-colors" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#b4e0cf] transition-colors">Military-Grade Encryption</h3>
                                    <p className="text-slate-400 text-sm leading-relaxed">
                                        AES-256 encryption for all sensitive data at rest. Your KYC information is cryptographically protected from unauthorized access.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Enhanced Trust Indicators */}
                        <div className="relative group">
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#6d4aff] via-[#b4e0cf] to-[#6d4aff] rounded-3xl opacity-10 group-hover:opacity-20 blur-xl transition duration-500"></div>
                            <div className="relative bg-[#1c1b2e]/70 backdrop-blur-2xl border border-white/20 rounded-3xl p-10 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                                <div className="grid md:grid-cols-4 gap-8 text-center">
                                    <div className="group/item hover:-translate-y-1 transition-transform duration-300">
                                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#6d4aff]/30 to-[#6d4aff]/10 rounded-2xl flex items-center justify-center group-hover/item:bg-gradient-to-br group-hover/item:from-[#6d4aff] group-hover/item:to-[#5835e0] transition-all duration-300 shadow-lg">
                                            <Shield className="w-10 h-10 text-[#6d4aff] group-hover/item:text-white transition-colors" />
                                        </div>
                                        <h4 className="text-base font-bold text-white mb-2">CERT-In</h4>
                                        <p className="text-sm text-slate-400">Compatible</p>
                                    </div>
                                    <div className="group/item hover:-translate-y-1 transition-transform duration-300">
                                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#b4e0cf]/30 to-[#b4e0cf]/10 rounded-2xl flex items-center justify-center group-hover/item:bg-gradient-to-br group-hover/item:from-[#b4e0cf] group-hover/item:to-[#8fd4ba] transition-all duration-300 shadow-lg">
                                            <CheckCircle2 className="w-10 h-10 text-[#b4e0cf] group-hover/item:text-[#1c1b2e] transition-colors" />
                                        </div>
                                        <h4 className="text-base font-bold text-white mb-2">IT Act 2000</h4>
                                        <p className="text-sm text-slate-400">Compliant</p>
                                    </div>
                                    <div className="group/item hover:-translate-y-1 transition-transform duration-300">
                                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#6d4aff]/30 to-[#6d4aff]/10 rounded-2xl flex items-center justify-center group-hover/item:bg-gradient-to-br group-hover/item:from-[#6d4aff] group-hover/item:to-[#5835e0] transition-all duration-300 shadow-lg">
                                            <Lock className="w-10 h-10 text-[#6d4aff] group-hover/item:text-white transition-colors" />
                                        </div>
                                        <h4 className="text-base font-bold text-white mb-2">ISO 27001</h4>
                                        <p className="text-sm text-slate-400">Ready</p>
                                    </div>
                                    <div className="group/item hover:-translate-y-1 transition-transform duration-300">
                                        <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-[#b4e0cf]/30 to-[#b4e0cf]/10 rounded-2xl flex items-center justify-center group-hover/item:bg-gradient-to-br group-hover/item:from-[#b4e0cf] group-hover/item:to-[#8fd4ba] transition-all duration-300 shadow-lg">
                                            <Shield className="w-10 h-10 text-[#b4e0cf] group-hover/item:text-[#1c1b2e] transition-colors" />
                                        </div>
                                        <h4 className="text-base font-bold text-white mb-2">Blockchain</h4>
                                        <p className="text-sm text-slate-400">Verified Audits</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}
