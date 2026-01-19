'use client';

import { useEffect, useState } from 'react';

// Coordinates relative to the container (0-100%)
// Targeted specifically to cover "PROTON" (approx left-center) and "NETWORK" (approx right-center)
const serverNodes = [
    // Left cluster (Americas/Atlantic - covering "Proton" area)
    { id: 'us-east', x: 25, y: 38, label: '104.23.1.2' },
    { id: 'us-west', x: 12, y: 42, label: '192.168.0.1' }, // Left edge
    { id: 'kan-cent', x: 19, y: 35, label: '24.11.9.1' }, // Mid-US
    { id: 'brazil', x: 28, y: 65, label: '45.77.12.9' },
    { id: 'eu-lon', x: 48, y: 28, label: '89.20.12.5' },

    // Right cluster (Asia/Pacific - covering "Network" area)
    { id: 'asia-sg', x: 72, y: 58, label: '201.55.0.9' },
    { id: 'asia-jp', x: 82, y: 40, label: '110.43.2.1' },
    { id: 'aus-syd', x: 85, y: 78, label: '54.21.9.8' },
    { id: 'ind-mum', x: 62, y: 45, label: '103.21.5.4' },
];

const trafficPaths = [
    // Left side hopping (User Request)
    { from: 'us-west', to: 'kan-cent' },
    { from: 'kan-cent', to: 'us-east' },
    { from: 'us-east', to: 'brazil' },
    { from: 'us-west', to: 'brazil' }, // Cross-continent

    // Global connection
    { from: 'us-east', to: 'eu-lon' },
    { from: 'eu-lon', to: 'ind-mum' },
    { from: 'ind-mum', to: 'asia-sg' },
    { from: 'asia-sg', to: 'asia-jp' },
    { from: 'asia-sg', to: 'aus-syd' },
];

export function WorldMapAnimation() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            <svg className="w-full h-full opacity-80" style={{ pointerEvents: 'none' }}>
                <defs>
                    <filter id="glow">
                        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Connection Lines */}
                {trafficPaths.map((path, i) => {
                    const start = serverNodes.find(n => n.id === path.from)!;
                    const end = serverNodes.find(n => n.id === path.to)!;

                    return (
                        <g key={i}>
                            {/* Base Line */}
                            <line
                                x1={`${start.x}%`} y1={`${start.y}%`}
                                x2={`${end.x}%`} y2={`${end.y}%`}
                                stroke="#6d4aff"
                                strokeWidth="1"
                                strokeOpacity="0.2"
                            />
                            {/* Animated Packet */}
                            <circle r="3" fill="#b4e0cf" opacity="0">
                                <animate
                                    attributeName="cx"
                                    from={`${start.x}%`}
                                    to={`${end.x}%`}
                                    dur={`${2 + i % 3}s`}
                                    repeatCount="indefinite"
                                    begin={`${i * 0.5}s`}
                                />
                                <animate
                                    attributeName="cy"
                                    from={`${start.y}%`}
                                    to={`${end.y}%`}
                                    dur={`${2 + i % 3}s`}
                                    repeatCount="indefinite"
                                    begin={`${i * 0.5}s`}
                                />
                                <animate
                                    attributeName="opacity"
                                    values="0;1;1;0"
                                    keyTimes="0;0.1;0.9;1"
                                    dur={`${2 + i % 3}s`}
                                    repeatCount="indefinite"
                                    begin={`${i * 0.5}s`}
                                />
                            </circle>
                        </g>
                    );
                })}

                {/* Nodes & Labels (Strategic Obscuration) */}
                {serverNodes.map((node) => (
                    <g key={node.id}>
                        {/* Glow Effect Background to obscure text underneath */}
                        <circle cx={`${node.x}%`} cy={`${node.y}%`} r="30" fill="url(#glow)" opacity="0.6">
                            <animate attributeName="opacity" values="0.4;0.7;0.4" dur="3s" repeatCount="indefinite" />
                        </circle>

                        {/* Actual Node */}
                        <circle cx={`${node.x}%`} cy={`${node.y}%`} r="4" fill="#6d4aff" stroke="#fff" strokeWidth="2" />

                        {/* Ping Animation Ring */}
                        <circle cx={`${node.x}%`} cy={`${node.y}%`} r="4" fill="none" stroke="#6d4aff" opacity="0.5">
                            <animate attributeName="r" from="4" to="24" dur="2s" repeatCount="indefinite" />
                            <animate attributeName="opacity" from="0.8" to="0" dur="2s" repeatCount="indefinite" />
                        </circle>

                        {/* Tech Label - Directly acts as text cover */}
                        <foreignObject x={`${node.x + 1}%`} y={`${node.y - 1.5}%`} width="120" height="40">
                            <div className="bg-[#100f1c]/90 border border-[#6d4aff]/30 px-2 py-1 rounded text-[10px] text-[#b4e0cf] font-mono shadow-[0_0_10px_rgba(0,0,0,0.8)] backdrop-blur-sm">
                                {node.label} <span className="text-green-400">●</span>
                            </div>
                        </foreignObject>
                    </g>
                ))}
            </svg>

            {/* Additional "Noise" Overlay specific for text areas if needed */}
            <div className="absolute top-[38%] left-[18%] w-[150px] h-[80px] bg-gradient-to-r from-transparent via-[#100f1c]/80 to-transparent blur-xl pointer-events-none" />
            <div className="absolute top-[40%] right-[12%] w-[150px] h-[80px] bg-gradient-to-r from-transparent via-[#100f1c]/80 to-transparent blur-xl pointer-events-none" />
        </div>
    );
}
