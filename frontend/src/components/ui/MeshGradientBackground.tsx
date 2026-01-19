'use client';

export function MeshGradientBackground() {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden bg-[#100f1c]">
            <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#6d4aff]/20 blur-[120px] rounded-full mix-blend-screen" />
            <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] bg-[#b4e0cf]/10 blur-[120px] rounded-full mix-blend-screen" />
            <div className="absolute bottom-[-20%] left-[20%] w-[60%] h-[40%] bg-[#2e2d4d]/30 blur-[120px] rounded-full mix-blend-screen" />
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
        </div>
    );
}
