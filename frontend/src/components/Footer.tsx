import Link from 'next/link';
import Image from 'next/image';
import { Twitter, Github, Linkedin, Mail, ArrowRight } from 'lucide-react';

const footerLinks = {
    product: [
        { name: 'Features', href: '/#features' },
        { name: 'Pricing', href: '/pricing' },
        { name: 'VPN Nodes', href: '/nodes' },
        { name: 'Roadmap', href: '/roadmap' },
    ],
    resources: [
        { name: 'Documentation', href: '/docs' },
        { name: 'API Reference', href: '/docs/api' },
        { name: 'Status', href: '/status' },
        { name: 'Blog', href: '/blog' },
    ],
    company: [
        { name: 'About', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Contact', href: '/contact' },
        { name: 'Partners', href: '/partners' },
    ],
    legal: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Transparency Report', href: '/transparency' },
        { name: 'GDPR', href: '/gdpr' },
    ],
};

export function Footer() {
    return (
        <footer className="relative w-full bg-[#0a0a0f] border-t border-white/5 pt-20 pb-10 overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#6d4aff]/5 rounded-full blur-[128px] pointer-events-none" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#b4e0cf]/5 rounded-full blur-[128px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <Link href="/" className="flex items-center gap-3 w-fit">
                            <div className="relative w-10 h-10">
                                <Image
                                    src="/logo.png"
                                    alt="SwordNet Logo"
                                    fill
                                    className="object-contain"
                                />
                            </div>
                            <span className="text-xl font-bold tracking-wide text-white">SWORDNET</span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed max-w-sm">
                            The world's first compliance-ready decentralized VPN.
                            Protecting privacy while ensuring regulatory transparency through blockchain verification.
                        </p>
                        <div className="flex items-center gap-4 mt-2">
                            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[#6d4aff]/20 hover:text-[#b4e0cf] transition-all border border-white/5 hover:border-[#6d4aff]/30 group">
                                <Twitter className="w-5 h-5 text-slate-400 group-hover:text-[#b4e0cf] transition-colors" />
                            </a>
                            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[#6d4aff]/20 hover:text-[#b4e0cf] transition-all border border-white/5 hover:border-[#6d4aff]/30 group">
                                <Github className="w-5 h-5 text-slate-400 group-hover:text-[#b4e0cf] transition-colors" />
                            </a>
                            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[#6d4aff]/20 hover:text-[#b4e0cf] transition-all border border-white/5 hover:border-[#6d4aff]/30 group">
                                <Linkedin className="w-5 h-5 text-slate-400 group-hover:text-[#b4e0cf] transition-colors" />
                            </a>
                            <a href="#" className="p-2.5 bg-white/5 rounded-full hover:bg-[#6d4aff]/20 hover:text-[#b4e0cf] transition-all border border-white/5 hover:border-[#6d4aff]/30 group">
                                <Mail className="w-5 h-5 text-slate-400 group-hover:text-[#b4e0cf] transition-colors" />
                            </a>
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-8">
                        {/* Product */}
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Product</h4>
                            <ul className="flex flex-col gap-3">
                                {footerLinks.product.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-slate-400 hover:text-[#b4e0cf] text-sm transition-colors hover:translate-x-1 inline-block duration-200">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources */}
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Resources</h4>
                            <ul className="flex flex-col gap-3">
                                {footerLinks.resources.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-slate-400 hover:text-[#b4e0cf] text-sm transition-colors hover:translate-x-1 inline-block duration-200">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Company */}
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Company</h4>
                            <ul className="flex flex-col gap-3">
                                {footerLinks.company.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-slate-400 hover:text-[#b4e0cf] text-sm transition-colors hover:translate-x-1 inline-block duration-200">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div className="flex flex-col gap-4">
                            <h4 className="text-white font-bold text-sm uppercase tracking-wider">Legal</h4>
                            <ul className="flex flex-col gap-3">
                                {footerLinks.legal.map((link) => (
                                    <li key={link.name}>
                                        <Link href={link.href} className="text-slate-400 hover:text-[#b4e0cf] text-sm transition-colors hover:translate-x-1 inline-block duration-200">
                                            {link.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Newsletter / Bottom Section */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} SwordNet Inc. All rights reserved.
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 text-slate-500 text-sm">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            All Systems Operational
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
