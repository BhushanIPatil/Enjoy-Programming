import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { LucideIcon } from 'lucide-react';
import { Check, X } from 'lucide-react';
import { theme as t } from './theme';
export const progress = (f: number, start: number, duration = 24) => interpolate(f, [start, start + duration], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
export const ease = (f: number, start: number, duration = 24) => { const p = progress(f, start, duration); return p * p * (3 - 2 * p); };
export const AnimatedCard: React.FC<React.PropsWithChildren<{
    at?: number;
    style?: React.CSSProperties;
    kind?: 'rise' | 'scale' | 'slide';
}>> = ({ children, at = 0, style, kind = 'rise' }) => {
    const f = useCurrentFrame();
    const { fps } = useVideoConfig();
    const p = spring({ fps, frame: f - at, config: { damping: 24, stiffness: 100 } });
    return <div style={{ opacity: progress(f, at, 12), transform: kind === 'scale' ? `scale(${.94 + .06 * p})` : kind === 'slide' ? `translateX(${(1 - p) * 60}px)` : `translateY(${(1 - p) * 32}px)`, ...style }}>{children}</div>;
};
export const AnimatedIcon: React.FC<{
    icon: LucideIcon;
    size?: number;
    color?: string;
    active?: boolean;
}> = ({ icon: Icon, size = 64, color = t.cyan, active = false }) => { const f = useCurrentFrame(); return <Icon size={size} strokeWidth={1.7} color={color} style={{ transform: `scale(${active ? 1 + .025 * Math.sin(f / 8) : 1})` }}/>; };
export const AnimatedText: React.FC<React.PropsWithChildren<{
    at?: number;
    size?: number;
    color?: string;
}>> = ({ children, at = 0, size = 52, color = t.text }) => <AnimatedCard at={at}><div style={{ fontSize: size, fontWeight: 700, color, letterSpacing: -1 }}>{children}</div></AnimatedCard>;
export const TypewriterText: React.FC<{
    text: string;
    at?: number;
    speed?: number;
}> = ({ text, at = 0, speed = 1.5 }) => { const f = useCurrentFrame(); return <>{text.slice(0, Math.max(0, Math.floor((f - at) / speed)))}</>; };
export const AnimatedNumber: React.FC<{
    from: number;
    to: number;
    at: number;
    duration?: number;
    currency?: boolean;
}> = ({ from, to, at, duration = 40, currency = false }) => { const f = useCurrentFrame(); const value = Math.round(from + (to - from) * ease(f, at, duration)); return <>{currency ? '₹' : ''}{value.toLocaleString('en-IN')}</>; };
export const CurrencyCounter: React.FC<{
    from: number;
    to: number;
    at: number;
}> = p => <AnimatedNumber {...p} currency/>;
export const StatusBadge: React.FC<{
    label: string;
    tone?: 'success' | 'pending' | 'error' | 'info';
}> = ({ label, tone = 'info' }) => { const color = { success: t.green, pending: t.amber, error: t.red, info: t.cyan }[tone]; return <div style={{ display: 'inline-flex', gap: 12, alignItems: 'center', border: `1px solid ${color}66`, background: `${color}15`, borderRadius: 12, padding: '12px 20px', color, fontSize: 25, fontWeight: 650 }}><span style={{ width: 8, height: 8, borderRadius: '50%', background: color }}/>{label}</div>; };
export const ProgressIndicator: React.FC<{
    size?: number;
}> = ({ size = 50 }) => { const f = useCurrentFrame(); return <svg width={size} height={size} viewBox="0 0 60 60" style={{ transform: `rotate(${f * 6}deg)` }}><circle cx="30" cy="30" r="24" fill="none" stroke={t.border} strokeWidth="4"/><path d="M30 6 A24 24 0 0 1 54 30" fill="none" stroke={t.cyan} strokeWidth="4" strokeLinecap="round"/></svg>; };
export const PulseEffect: React.FC<{
    x: number;
    y: number;
    color?: string;
}> = ({ x, y, color = t.cyan }) => { const f = useCurrentFrame(); const p = (f % 75) / 75; return <circle cx={x} cy={y} r={30 + p * 55} fill="none" stroke={color} opacity={(1 - p) * .35} strokeWidth={2}/>; };
export const HighlightOverlay: React.FC<{
    active?: boolean;
    children: React.ReactNode;
}> = ({ active, children }) => <div style={{ border: `2px solid ${active ? t.cyan : t.border}`, borderRadius: 22, padding: 24, background: active ? '#38BDF80D' : 'transparent' }}>{children}</div>;
export const AnimatedCheckmark = () => <Check size={34} color={t.green}/>;
export const AnimatedCross = () => <X size={34} color={t.red}/>;
export const GridBackground = () => { const f = useCurrentFrame(); return <div style={{ position: 'absolute', inset: 0, backgroundColor: t.background, backgroundImage: 'radial-gradient(ellipse at 55% 40%, #13304A70, transparent 65%), linear-gradient(#33415522 1px,transparent 1px),linear-gradient(90deg,#33415522 1px,transparent 1px)', backgroundSize: '100% 100%,64px 64px,64px 64px', backgroundPosition: `center,0 ${f / 50}px,0 0` }}/>; };
export const TooltipLabel: React.FC<React.PropsWithChildren> = ({ children }) => <div style={{ fontSize: 24, color: t.muted, lineHeight: 1.5 }}>{children}</div>;
export const AnimatedList: React.FC<{
    items: string[];
    at?: number;
}> = ({ items, at = 0 }) => <div style={{ display: 'grid', gap: 22 }}>{items.map((item, i) => <AnimatedCard key={item} at={at + i * 14}><div style={{ display: 'flex', alignItems: 'center', gap: 16, fontSize: 30 }}><AnimatedCheckmark />{item}</div></AnimatedCard>)}</div>;
export const CameraTransform: React.FC<React.PropsWithChildren<{
    scale?: number;
    x?: number;
    y?: number;
}>> = ({ children, scale = 1, x = 0, y = 0 }) => <div style={{ transform: `translate(${x}px,${y}px) scale(${scale})`, transformOrigin: 'center' }}>{children}</div>;
export const SceneTransition: React.FC<React.PropsWithChildren<{
    duration: number;
}>> = ({ children, duration }) => { const f = useCurrentFrame(); return <div style={{ opacity: Math.min(progress(f, 0, 10), 1 - progress(f, duration - 8, 8)) }}>{children}</div>; };
export type Point = {
    x: number;
    y: number;
};
export const AnimatedConnector: React.FC<{
    from: Point;
    to: Point;
    at?: number;
    color?: string;
    reverse?: boolean;
    broken?: boolean;
    label?: string;
}> = ({ from, to, at = 0, color = t.cyan, reverse = false, broken = false, label }) => {
    const f = useCurrentFrame();
    const p = progress(f, at, 24);
    const dx = to.x - from.x, dy = to.y - from.y;
    const len = Math.hypot(dx, dy);
    const ux = dx / len, uy = dy / len;
    const end = { x: to.x - ux * 12, y: to.y - uy * 12 };
    return <g opacity={progress(f, at, 10)}><path d={`M${from.x} ${from.y} L${end.x} ${end.y}`} stroke={broken ? t.red : t.connector} strokeWidth={4} strokeDasharray={broken ? '12 12' : len} strokeDashoffset={broken ? 0 : len * (1 - p)} fill="none"/><path d={`M${to.x} ${to.y} L${end.x - uy * 6} ${end.y + ux * 6} L${end.x + uy * 6} ${end.y - ux * 6} Z`} fill={broken ? t.red : color}/>{!broken && f > at + 24 && Array.from({ length: 2 }, (_, i) => { const q = ((f - at - 24 + i * 50) % 100) / 100; const a = reverse ? 1 - q : q; return <circle key={i} cx={from.x + dx * a} cy={from.y + dy * a} r={6} fill={color}/>; })}{label && <text x={(from.x + to.x) / 2} y={(from.y + to.y) / 2 - 18} textAnchor="middle" fill={t.secondary} fontSize={22}>{label}</text>}</g>;
};
export const AnimatedArrow = AnimatedConnector;
export const MovingDataPacket = AnimatedConnector;
export const GlowEffect = HighlightOverlay;
