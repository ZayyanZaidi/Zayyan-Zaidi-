import React from 'react';
import { ProjectItem } from '../data/portfolioData';

export function ZZMonogram({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="zzGrad" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="55%" stopColor="#0D9488" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>
      <rect width="36" height="36" rx="10" fill="url(#zzGrad)" />
      <path
        d="M8.5 11.5H16.5L9.5 24.5H17.5"
        stroke="white"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 11.5H27.5L20.5 24.5H28.5"
        stroke="white"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.92"
      />
    </svg>
  );
}

export function OracleEmblem({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ociBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#EA580C" />
          <stop offset="100%" stopColor="#C2410C" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#ociBg)" />
      <rect
        x="11"
        y="17.5"
        width="26"
        height="13"
        rx="6.5"
        stroke="white"
        strokeWidth="3.2"
      />
      <circle cx="38" cy="11" r="2.2" fill="white" fillOpacity="0.6" />
    </svg>
  );
}

export function GoogleCloudEmblem({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" className={className} aria-hidden="true">
      <rect width="44" height="44" rx="12" className="fill-[#0F172A] dark:fill-white/10" />
      <path
        d="M27.6 18.6A6.8 6.8 0 0 0 15.1 20.5a4.8 4.8 0 0 0 .9 9.5h11a5.7 5.7 0 0 0 .6-11.4Z"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 14.3a6.8 6.8 0 0 1 7.8 4.3"
        stroke="#F59E0B"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M15.1 20.5a4.8 4.8 0 0 0 .9 9.5h6"
        stroke="#10B981"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="29.5" cy="24.2" r="2" fill="#3B82F6" />
    </svg>
  );
}

/**
 * Bespoke abstract SVG artwork for each featured project card
 * so cards feel editorial and crafted rather than plain colored boxes.
 */
export function ProjectArtwork({ id }: { id: ProjectItem['id'] }) {
  switch (id) {
    case 'farokht':
      return (
        <svg viewBox="0 0 320 130" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-farokht" x1="0" y1="0" x2="320" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1D4ED8" stopOpacity="0.16" />
              <stop offset="55%" stopColor="#0D9488" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <rect width="320" height="130" fill="url(#art-farokht)" />
          {/* Layered storefront cards */}
          <rect x="148" y="24" width="120" height="82" rx="12" fill="white" fillOpacity="0.55" stroke="#2563EB" strokeOpacity="0.25" />
          <rect x="160" y="38" width="54" height="36" rx="6" fill="#2563EB" fillOpacity="0.22" />
          <rect x="222" y="38" width="34" height="10" rx="5" fill="#0D9488" fillOpacity="0.4" />
          <rect x="222" y="54" width="26" height="6" rx="3" fill="#141413" fillOpacity="0.18" />
          <rect x="160" y="82" width="96" height="10" rx="5" fill="#EA580C" fillOpacity="0.32" />
          <circle cx="272" cy="34" r="18" fill="#0D9488" fillOpacity="0.2" />
          <path d="M26 104 C 72 68, 108 112, 160 66 S 246 42, 304 20" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
        </svg>
      );

    case 'dashpro':
      return (
        <svg viewBox="0 0 320 130" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-dashpro" x1="0" y1="0" x2="320" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <rect width="320" height="130" fill="url(#art-dashpro)" />
          {/* Abstract mini analytics bars */}
          <rect x="172" y="68" width="14" height="38" rx="4" fill="#0D9488" fillOpacity="0.45" />
          <rect x="194" y="50" width="14" height="56" rx="4" fill="#0D9488" fillOpacity="0.65" />
          <rect x="216" y="60" width="14" height="46" rx="4" fill="#2563EB" fillOpacity="0.4" />
          <rect x="238" y="34" width="14" height="72" rx="4" fill="#2563EB" fillOpacity="0.68" />
          <rect x="260" y="44" width="14" height="62" rx="4" fill="#0D9488" fillOpacity="0.52" />
          <path d="M168 62 L198 44 L224 54 L246 28 L278 36" stroke="#141413" strokeOpacity="0.32" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="246" cy="28" r="4" fill="#2563EB" />
          <circle cx="246" cy="28" r="8" fill="#2563EB" fillOpacity="0.18" />
        </svg>
      );

    case 'insurance-system':
      return (
        <svg viewBox="0 0 320 130" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-ins" x1="0" y1="0" x2="320" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#334155" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#0D9488" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <rect width="320" height="130" fill="url(#art-ins)" />
          {/* Relational shield & table topology */}
          <path d="M236 22 L272 34 V64 C272 86 254 102 236 108 C218 102 200 86 200 64 V34 Z" fill="white" fillOpacity="0.52" stroke="#0D9488" strokeOpacity="0.4" strokeWidth="1.8" />
          <path d="M224 64 L233 73 L250 54" stroke="#0D9488" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <rect x="148" y="38" width="40" height="8" rx="4" fill="#334155" fillOpacity="0.2" />
          <rect x="148" y="54" width="32" height="8" rx="4" fill="#0D9488" fillOpacity="0.28" />
          <rect x="148" y="70" width="38" height="8" rx="4" fill="#334155" fillOpacity="0.15" />
          <rect x="148" y="86" width="26" height="8" rx="4" fill="#334155" fillOpacity="0.15" />
        </svg>
      );

    case 'dodo-chatbot':
      return (
        <svg viewBox="0 0 320 130" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-dodo" x1="0" y1="0" x2="320" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EA580C" stopOpacity="0.16" />
              <stop offset="60%" stopColor="#F59E0B" stopOpacity="0.14" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <rect width="320" height="130" fill="url(#art-dodo)" />
          {/* Hybrid chat bubbles + neural waveform */}
          <rect x="158" y="28" width="96" height="28" rx="14" fill="white" fillOpacity="0.65" stroke="#EA580C" strokeOpacity="0.3" />
          <circle cx="178" cy="42" r="3" fill="#EA580C" fillOpacity="0.6" />
          <circle cx="190" cy="42" r="3" fill="#F59E0B" fillOpacity="0.7" />
          <circle cx="202" cy="42" r="3" fill="#2563EB" fillOpacity="0.6" />
          <rect x="190" y="68" width="96" height="28" rx="14" fill="#EA580C" fillOpacity="0.24" stroke="#EA580C" strokeOpacity="0.35" />
          <rect x="206" y="79" width="54" height="6" rx="3" fill="#EA580C" fillOpacity="0.5" />
          <path d="M40 94 Q 76 62, 112 90 T 174 74" stroke="#EA580C" strokeOpacity="0.35" strokeWidth="1.8" fill="none" />
        </svg>
      );

    case 'budgetwise':
      return (
        <svg viewBox="0 0 320 130" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-budget" x1="0" y1="0" x2="320" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0D9488" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <rect width="320" height="130" fill="url(#art-budget)" />
          {/* Concentric allocation rings */}
          <circle cx="238" cy="66" r="42" stroke="#0D9488" strokeOpacity="0.22" strokeWidth="8" fill="none" />
          <circle cx="238" cy="66" r="42" stroke="#0D9488" strokeOpacity="0.62" strokeWidth="8" fill="none" strokeDasharray="175 270" strokeLinecap="round" transform="rotate(-90 238 66)" />
          <circle cx="238" cy="66" r="26" stroke="#2563EB" strokeOpacity="0.52" strokeWidth="7" fill="none" strokeDasharray="105 180" strokeLinecap="round" transform="rotate(40 238 66)" />
          <circle cx="238" cy="66" r="9" fill="#0D9488" fillOpacity="0.65" />
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 320 130" className="w-full h-full object-cover" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <linearGradient id="art-lucky" x1="0" y1="0" x2="320" y2="130" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#EA580C" stopOpacity="0.16" />
            </linearGradient>
          </defs>
          <rect width="320" height="130" fill="url(#art-lucky)" />
          {/* Isometric mystery box */}
          <g transform="translate(232, 66)">
            <polygon points="0,-38 36,-18 0,2 -36,-18" fill="#2563EB" fillOpacity="0.3" stroke="#2563EB" strokeOpacity="0.45" />
            <polygon points="-36,-18 0,2 0,40 -36,20" fill="#0D9488" fillOpacity="0.28" stroke="#0D9488" strokeOpacity="0.45" />
            <polygon points="36,-18 0,2 0,40 36,20" fill="#EA580C" fillOpacity="0.28" stroke="#EA580C" strokeOpacity="0.45" />
          </g>
          <circle cx="176" cy="40" r="6" fill="#EA580C" fillOpacity="0.38" />
          <circle cx="288" cy="96" r="8" fill="#2563EB" fillOpacity="0.25" />
        </svg>
      );
  }
}
