import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import timeline from './timeline.json';
import { theme as t } from './theme';
import { GridBackground, SceneTransition, progress } from './motion';
import * as scenes from './scenes';
type SceneDefinition = (typeof timeline.scenes)[number];
const sceneComponents: Record<string, React.FC<scenes.SceneProps>> = { OpeningHook: scenes.OpeningHook, PaymentInterface: scenes.PaymentInterface, AddressResolution: scenes.AddressResolution, PaymentRequest: scenes.PaymentRequest, PaymentSecurity: scenes.PaymentSecurity, DigitalLedgers: scenes.DigitalLedgers, DuplicateTransactionSimulation: scenes.DuplicateTransactionSimulation, PendingPayments: scenes.PendingPayments, NetSettlementDiagram: scenes.NetSettlementDiagram, FastPayments: scenes.FastPayments, CompleteJourney: scenes.CompleteJourney };
const Scene: React.FC<{
    scene: SceneDefinition;
}> = ({ scene }) => {
    const Component = sceneComponents[scene.component];
    const q = (id: number | string) => { const cue = scene.animationCues.find(c => c.id === String(id)); if (!cue)
        throw new Error(`Missing cue ${id} in scene ${scene.id}`); return cue.startFrame - scene.startFrame; };
    return <SceneTransition duration={scene.durationInFrames}><div style={{ position: 'absolute', left: 96, top: 80, width: 1728, fontSize: 57, fontWeight: 750, lineHeight: 1.2, letterSpacing: -1.7, textAlign: 'left' }}>{scene.title}</div><div style={{ position: 'absolute', left: 96, top: 200, width: 1728, height: 800 }}><Component q={q}/></div></SceneTransition>;
};
export const GooglePayVideo: React.FC = () => {
    const frame = useCurrentFrame();
    const globalOpacity = 1 - progress(frame, timeline.durationInFrames - 14, 14);
    return <AbsoluteFill
        style={{
            fontFamily: t.font,
            color: t.text,
            background: t.background,
            opacity: globalOpacity,
            fontSize: 0
        }}
    ><style>{`*{box-sizing:border-box} svg{flex-shrink:0} body{margin:0}`}</style><GridBackground />{timeline.scenes.map(scene => <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.durationInFrames}><Scene scene={scene}/></Sequence>)}<Audio src={staticFile('google-pay/voiceover.m4a')}/></AbsoluteFill>;
};
