'use client';

import { MeshGradientBackground } from '@/components/ui/MeshGradientBackground';

interface ContentPageLayoutProps {
    title: string;
    subtitle?: string;
    children?: React.ReactNode;
}

export function ContentPageLayout({ title, subtitle, children }: ContentPageLayoutProps) {
    return (
        <div className="relative min-h-screen bg-[#100f1c] text-white pt-32 pb-20">
            <MeshGradientBackground />
            <div className="relative z-10 max-w-4xl mx-auto px-6">
                <div className="mb-16 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-[#b4e0cf] to-[#6d4aff]">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                            {subtitle}
                        </p>
                    )}
                </div>
                <div className="bg-[#1c1b2e]/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
                    {children || (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-20 h-20 bg-gradient-to-br from-[#6d4aff]/20 to-[#b4e0cf]/10 rounded-full flex items-center justify-center mb-6 border border-white/5">
                                <span className="text-3xl">🚧</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-white">Under Construction</h3>
                            <p className="text-slate-400 max-w-md mx-auto">
                                We are currently building this page. Please check back soon for updates.
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
