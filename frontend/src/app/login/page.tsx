'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Lock, Mail, ArrowRight, Shield } from 'lucide-react';
import { MeshGradientBackground } from '@/components/ui/MeshGradientBackground';

export default function LoginPage() {
    return (
        <main className="min-h-screen bg-[#100f1c] relative flex items-center justify-center p-6 overflow-hidden">
            {/* Background */}
            <MeshGradientBackground />

            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#100f1c_100%)] pointer-events-none" />

            {/* Login Card */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                vocab="0.5"
                className="w-full max-w-md bg-[#1c1b2e]/60 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-8 md:p-10 shadow-[0_0_50px_-10px_rgba(0,0,0,0.5)] relative z-10"
            >
                {/* Logo Area */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block mb-4 hover:scale-105 transition-transform">
                        <div className="text-2xl font-bold text-white tracking-tight flex items-center justify-center gap-2">
                            <Shield className="w-8 h-8 text-[#6d4aff] fill-[#6d4aff]/20" />
                            <span>Sword<span className="text-[#6d4aff]">Net</span></span>
                        </div>
                    </Link>
                    <h1 className="text-2xl font-bold text-white mb-2">Welcome Back</h1>
                    <p className="text-[#8f9099] text-sm">Secure access to your privacy dashboard.</p>
                </div>

                {/* Form */}
                <form className="space-y-5">
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold text-white uppercase tracking-wider ml-1">Email Address</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8f9099] group-focus-within:text-[#6d4aff] transition-colors" />
                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="w-full bg-[#0a0a0f]/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-[#8f9099]/50 focus:outline-none focus:border-[#6d4aff] focus:ring-1 focus:ring-[#6d4aff] transition-all"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-xs font-bold text-white uppercase tracking-wider">Password</label>
                            <a href="#" className="text-xs text-[#6d4aff] hover:text-[#b4e0cf] transition-colors">Forgot password?</a>
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#8f9099] group-focus-within:text-[#6d4aff] transition-colors" />
                            <input
                                type="password"
                                placeholder="••••••••"
                                className="w-full bg-[#0a0a0f]/50 border border-white/10 rounded-xl py-3.5 pl-12 pr-4 text-white placeholder:text-[#8f9099]/50 focus:outline-none focus:border-[#6d4aff] focus:ring-1 focus:ring-[#6d4aff] transition-all"
                            />
                        </div>
                    </div>

                    <button className="w-full bg-gradient-to-r from-[#6d4aff] to-[#5835e0] text-white font-bold py-4 rounded-xl shadow-[0_10px_30px_-10px_rgba(109,74,255,0.5)] hover:shadow-[0_10px_40px_-5px_rgba(109,74,255,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 group">
                        Sign In securely
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                {/* Footer */}
                <div className="mt-8 text-center pt-6 border-t border-white/5">
                    <p className="text-[#8f9099] text-sm">
                        Don't have an account?{' '}
                        <Link href="/signup" className="text-white font-bold hover:text-[#b4e0cf] transition-colors">
                            Create one now
                        </Link>
                    </p>
                </div>
            </motion.div>

            {/* Compliance Badge */}
            <div className="absolute bottom-6 flex items-center gap-2 opacity-50">
                <Shield className="w-4 h-4 text-[#8f9099]" />
                <span className="text-xs text-[#8f9099] font-mono tracking-widest">ENCRYPTED CONNECTION</span>
            </div>
        </main>
    );
}
