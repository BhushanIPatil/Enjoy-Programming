import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Smartphone, User, Landmark, Database, Network, Server, Check, ShieldCheck, LockKeyhole, WifiOff, Search, ArrowRight, Mail, AtSign, Clock, RotateCcw, GitBranch, Bell, MousePointer2, Braces } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { theme as t } from './theme';
import { AnimatedCard, AnimatedIcon, AnimatedConnector, AnimatedList, CurrencyCounter, StatusBadge, ProgressIndicator, progress, TypewriterText } from './motion';
export const panel: React.CSSProperties = { background: t.panel, border: `1px solid ${t.border}`, borderRadius: 24, padding: 30 };
export const BANK_ACCOUNT_CARD_WIDTH = 480;
export const CenteredInGap: React.FC<React.PropsWithChildren<{
    left: number; right: number; y: number; at?: number; width?: number;
}>> = ({children,left,right,y,at=0,width}) => <div style={{position:'absolute',left,top:y,width:right-left,display:'flex',justifyContent:'center'}}><AnimatedCard at={at} style={{width:width??'max-content',maxWidth:'calc(100% - 64px)'}}>{children}</AnimatedCard></div>;
export const Place: React.FC<React.PropsWithChildren<{
    x: number;
    y: number;
    w?: number;
    at?: number;
}>> = ({ children, x, y, w, at = 0 }) => <div style={{ position: 'absolute', left: x, top: y, width: w }}><AnimatedCard at={at}>{children}</AnimatedCard></div>;
export const Caption: React.FC<React.PropsWithChildren<{
    color?: string;
}>> = ({ children, color = t.secondary }) => <div style={{ fontSize: 27, lineHeight: 1.45, color }}>{children}</div>;
export const Term: React.FC<{
    term: React.ReactNode;
    detail?: string;
    icon?: LucideIcon;
    color?: string;
}> = ({ term, detail, icon: Icon = Network, color = t.cyan }) => <div style={{ ...panel, borderColor: `${color}66`, display: 'flex', gap: 26, alignItems: 'center' }}><AnimatedIcon icon={Icon} color={color}/><div><div style={{ fontSize: 44, fontWeight: 750, color, letterSpacing: -1 }}>{term}</div>{detail && <div style={{ fontSize: 27, color: t.secondary, marginTop: 8, lineHeight: 1.4 }}>{detail}</div>}</div></div>;
export const Node: React.FC<{
    label: string;
    icon?: LucideIcon;
    detail?: string;
    active?: boolean;
    color?: string;
    w?: number;
    compact?: boolean;
}> = ({ label, icon = Landmark, detail, active = false, color = t.blue, w = 240, compact=false }) => <div style={{ ...panel, width: w, textAlign: 'center', padding: compact?'18px 16px':'28px 16px', borderColor: active ? color : t.border, boxShadow: active ? `0 0 30px ${color}18` : undefined }}><AnimatedIcon icon={icon} size={compact?52:64} color={color} active={active}/><div style={{ fontSize: compact?28:30, fontWeight: 700, marginTop: compact?10:16 }}>{label}</div>{detail && <div style={{ fontSize: 22, color: t.muted, marginTop: 10 }}>{detail}</div>}</div>;
export const BankNode = Node;
export const DatabaseNode: React.FC<{
    label?: string;
    active?: boolean;
}> = ({ label = 'Bank ledger', active }) => <Node label={label} icon={Database} active={active}/>;
export const NetworkNode: React.FC<{
    label?: string;
    active?: boolean;
}> = ({ label = 'NPCI UPI Network', active }) => <Node label={label} icon={Network} active={active} color={t.cyan}/>;
export const MobilePaymentScreen: React.FC<{
    state?: string;
    recipient?: string;
    amount?: number;
    pinProgress?: number;
    scale?: number;
}> = ({ state = 'amount', recipient = 'Rahul', amount = 500, pinProgress = 4, scale = 1 }) => {
    const f = useCurrentFrame();
    const success = state === 'success' || state === 'received';
    const pending = state === 'pending';
    return <div style={{ width: 340, height: 594, border: `3px solid ${t.border}`, borderRadius: 48, padding: 14, background: '#080F1B', boxShadow: '0 26px 60px #0005', transform: `scale(${scale})`, transformOrigin: 'top left' }}><div style={{ position: 'relative', height: '100%', borderRadius: 34, background: 'linear-gradient(160deg,#1C3046,#101B2A)', padding: '48px 24px 20px', textAlign: 'center', overflow: 'hidden' }}><div style={{ position: 'absolute', top: 15, left: 123, width: 66, height: 7, borderRadius: 10, background: '#060C17' }}/><div style={{ fontSize: 20, color: t.muted, marginBottom: 24 }}>Google Pay · Demo</div><div style={{ margin: '0 auto 14px', width: 66, height: 66, background: '#60A5FA20', borderRadius: 23, display: 'grid', placeItems: 'center' }}>{success ? <Check size={40} color={t.green}/> : <User size={35} color={t.blue}/>}</div><div style={{ fontSize: 28, fontWeight: 650 }}>{state === 'received' ? 'Received by Rahul' : `Paying ${recipient}`}</div><div style={{ fontSize: 19, color: t.muted, marginTop: 8 }}>rahul@bank</div><div style={{ fontSize: 66, fontWeight: 750, margin: '24px 0', letterSpacing: -2 }}>{state === 'initial' ? '₹0' : `₹${amount}`}</div>{state === 'pin' ? <><div style={{ fontSize: 23, color: t.secondary }}>Enter UPI PIN</div><div style={{ fontSize: 42, letterSpacing: 16, marginTop: 22, color: t.cyan }}>{Array.from({ length: 4 }, (_, i) => i < pinProgress ? '●' : '○').join('')}</div><div style={{ fontSize: 18, color: t.muted, marginTop: 20 }}>Protected bank authorization</div></> : state === 'processing' ? <div style={{ display: 'grid', placeItems: 'center', gap: 14 }}><ProgressIndicator /><Caption>Processing</Caption></div> : success || pending || state === 'failed' ? <><div style={{ fontSize: 26, fontWeight: 700, color: success ? t.green : pending ? t.amber : t.red }}>{state === 'received' ? '₹500 Received' : success ? 'Payment Successful' : pending ? 'Payment Pending' : 'Payment Rejected'}</div><div style={{ fontSize: 18, color: t.muted, marginTop: 18 }}>TXN_001 · Illustrative</div></> : <><div style={{ fontSize: 19, color: t.muted }}>From your linked bank account</div><div style={{ borderRadius: 16, marginTop: 26, padding: 17, fontSize: 27, fontWeight: 700, background: t.cyan, color: t.background, transform: state === 'pressed' ? `scale(${.96 + .02 * Math.sin(f)})` : undefined }}>Pay ₹500</div></>}</div></div>;
};
export const BankAccountCard: React.FC<{
    holder: string;
    bank: string;
    from: number;
    to: number;
    at: number;
    change?: string;
    tone?: string;
    revealAt?: number;
}> = ({ holder, bank, from, to, at, change, tone = t.green, revealAt = 0 }) => { const f = useCurrentFrame(); return <div style={{ ...panel, width: BANK_ACCOUNT_CARD_WIDTH, padding: 30, borderColor: f >= at ? `${tone}99` : t.border }}><div style={{ display: 'flex', alignItems: 'center', gap: 18, color: t.blue }}><Landmark size={36}/><span style={{ fontSize: 27 }}>{bank}</span></div><div style={{ fontSize: 23, color: t.muted, marginTop: 24 }}>{holder} · Account balance</div><div style={{ fontSize: 76, fontWeight: 750, marginTop: 12, fontVariantNumeric: 'tabular-nums', letterSpacing: -2 }}>{f < revealAt ? <span style={{ fontSize: 42, color: t.muted }}>Digital records</span> : f < at ? <CurrencyCounter from={0} to={from} at={revealAt}/> : <CurrencyCounter from={from} to={to} at={at}/>}</div><div style={{ height: 48, marginTop: 16, fontSize: 30, fontWeight: 700, color: tone, opacity: progress(f, at, 12) }}>{change}</div><div style={{ borderTop: `1px solid ${t.border}`, paddingTop: 18, fontFamily: t.mono, fontSize: 20, color: t.muted }}>TXN_001 · Separate bank ledger</div></div>; };
export const ValidationChecklist: React.FC<{
    at?: number;
    items?: string[];
}> = ({ at = 0, items = ['Account validation', 'Sufficient balance', 'Payment authorization', 'Transaction eligibility'] }) => <div style={panel}><div style={{ fontSize: 23, color: t.muted, marginBottom: 24 }}>BANK VALIDATION ENGINE</div><AnimatedList at={at} items={items}/></div>;
export const TransactionDataCard: React.FC<{
    at?: number;
    fieldFrames?: number[];
}> = ({ at = 0, fieldFrames }) => { const f = useCurrentFrame(); const rows = [['transactionId', '"TXN_001"'], ['sender', '"user@bank"'], ['receiver', '"rahul@bank"'], ['amount', '500'], ['currency', '"INR"']]; return <div style={{ ...panel, width: 690 }}><div style={{ fontSize: 24, color: t.muted, marginBottom: 25, display: 'flex', gap: 16 }}><Braces size={28}/>Illustrative Payment Request</div><div style={{ fontFamily: t.mono, fontSize: 28, lineHeight: 1.9 }}><div style={{ color: t.muted }}>{'{'}</div>{rows.map(([key, value], i) => <div key={key} style={{ paddingLeft: 22, opacity: progress(f, fieldFrames?.[i] ?? at + i * 14, 12) }}><span style={{ color: t.cyan }}>"{key}"</span><span>: </span><span style={{ color: t.green }}>{value}</span>{i < 4 ? ',' : ''}</div>)}<div style={{ color: t.muted }}>{'}'}</div></div><div style={{ fontSize: 20, color: t.muted, marginTop: 20 }}>Educational sample · not an actual API specification</div></div>; };
export const PaymentArchitectureDiagram: React.FC<{
    at?: number;
    visible?: number;
    active?: number;
    failure?: boolean;
    caption?: string;
}> = ({ at = 0, visible = 5, active = -1, failure = false, caption }) => {
    const nodes = [{ x: 30, y: 190, label: 'Google Pay', icon: Smartphone, detail: 'Payment application' }, { x: 370, y: 190, label: 'PSP Bank', icon: Server, detail: 'Partner banking system' }, { x: 710, y: 190, label: 'NPCI UPI', icon: Network, detail: 'Network routing' }, { x: 1390, y: 45, label: 'Sender Bank', icon: Landmark, detail: 'Own ledger / database' }, { x: 1390, y: 360, label: 'Receiver Bank', icon: Landmark, detail: 'Own ledger / database' }];
    return <div style={{ position: 'relative', width: 1630, height: 650 }}><svg width={1630} height={650} style={{ position: 'absolute', inset: 0 }}>{visible > 1 && <AnimatedConnector from={{ x: 270, y: 282 }} to={{ x: 370, y: 282 }} at={at + 15}/>}{visible > 2 && <AnimatedConnector from={{ x: 610, y: 282 }} to={{ x: 710, y: 282 }} at={at + 30}/>}{visible > 3 && <AnimatedConnector from={{ x: 950, y: 250 }} to={{ x: 1390, y: 135 }} at={at + 45}/>}{visible > 4 && <AnimatedConnector from={{ x: 950, y: 320 }} to={{ x: 1390, y: 450 }} at={at + 60} broken={failure}/>}</svg>{nodes.slice(0, visible).map((n, i) => <Place key={n.label} x={n.x} y={n.y} at={at + i * 8}><Node {...n} active={active === i} color={i === 2 ? t.cyan : t.blue}/></Place>)}<Place x={1050} y={0} w={580}><div style={{fontSize:22,color:t.muted}}>Simplified educational architecture</div></Place>{caption && <Place x={50} y={590}><Caption>{caption}</Caption></Place>}</div>;
};
export const LedgerTable: React.FC<{
    debit: boolean;
    credit: boolean;
}> = ({ debit, credit }) => <div style={{ ...panel, padding: 18 }}><div style={{ display: 'flex', gap: 12, color: t.muted, fontSize: 21, marginBottom: 10 }}><Database size={26}/>ILLUSTRATIVE RECORDS · INDEPENDENT BANK DATABASES</div><div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.2fr 1fr 1fr', gap: 10, fontSize: 24 }}>{['Account', 'Before', 'Change', 'After'].map(x => <div key={x} style={{ color: t.muted, fontSize: 20, paddingBottom: 6 }}>{x}</div>)}{['You', '₹10,000', debit ? '−₹500' : '—', debit ? '₹9,500' : '₹10,000', 'Rahul', '₹2,000', credit ? '+₹500' : '—', credit ? '₹2,500' : '₹2,000'].map((x, i) => <div key={i} style={{ padding: '6px 0', color: i === 2 ? t.red : i === 6 ? t.green : t.text }}>{x}</div>)}</div></div>;
export const NetworkFailureEffect = () => <div style={{ display: 'flex', alignItems: 'center', gap: 18, color: t.red, fontSize: 31 }}><WifiOff size={44}/>Response timeout</div>;
export const TechnicalTermReveal = Term;
export const ComparisonLayout: React.FC<React.PropsWithChildren> = ({ children }) => <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>{children}</div>;
export const SecurityAnimation: React.FC<{
    stage: number;
    pinAt: number;
}> = ({ stage, pinAt }) => { const f = useCurrentFrame(); return <div style={{ display: 'flex', alignItems: 'center', gap: 100 }}><MobilePaymentScreen state={stage < 2 ? 'amount' : stage === 2 ? 'pin' : stage === 4 ? 'failed' : 'processing'} pinProgress={Math.floor((f - pinAt) / 12) + 1}/><div style={{ width: 650 }}><Term term={stage === 0 ? 'A phone number + UPI ID' : stage === 1 ? 'Authorization required' : stage === 4 ? 'Verification failed' : 'Protected authorization'} icon={stage === 4 ? LockKeyhole : ShieldCheck} color={stage === 0 ? t.amber : stage === 4 ? t.red : t.green} detail={stage === 0 ? 'Is that enough to send a payment?' : stage === 1 ? 'A phone number and UPI ID are not enough.' : 'Masked PIN · encrypted authentication information'}/><div style={{ marginTop: 40 }}><Node label={stage === 0 ? 'Your bank account' : 'Bank verification'} icon={LockKeyhole} w={650} active={stage > 0} detail={stage === 0 ? 'Illustrative masked identity' : 'No plaintext PIN · not stored by the payment app'}/></div>{stage === 4 && <div style={{ display: 'flex', gap: 24, marginTop: 24 }}><StatusBadge label="Correct PIN: approve" tone="success"/><StatusBadge label="Wrong PIN: reject" tone="error"/></div>}</div></div>; };
export const SubscribeOutro: React.FC<{
    at: number;
}> = ({ at }) => { const f = useCurrentFrame(); const p = progress(f, at + 60, 20); return <div style={{ textAlign: 'center', paddingTop: 80 }}><div style={{ fontSize: 24, color: t.cyan, letterSpacing: 7 }}>UNDERSTAND WHAT POWERS YOUR WORLD</div><div style={{ fontSize: 96, fontWeight: 800, letterSpacing: -4, marginTop: 35 }}>ENJOY <span style={{ color: t.cyan }}>PROGRAMMING</span></div><div style={{ fontSize: 31, color: t.secondary, marginTop: 30 }}>Discover the programming behind everyday technology.</div><div style={{ display: 'inline-flex', alignItems: 'center', gap: 25, background: t.cyan, color: t.background, padding: '22px 38px', borderRadius: 18, fontSize: 32, fontWeight: 750, marginTop: 60, transform: `scale(${1 - .04 * Math.sin(p * Math.PI)})` }}>{p < .6 ? 'Subscribe' : 'Subscribed'}<Bell size={32} style={{ transform: `rotate(${p > .7 ? Math.sin(f / 3) * 10 : 0}deg)` }}/></div><MousePointer2 size={45} style={{ position: 'absolute', left: 1100, top: 450 - p * 45, opacity: progress(f, at + 30, 15) }}/></div>; };
