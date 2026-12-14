import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Bot,
  BrickWall,
  Cloud,
  CloudCog,
  Crosshair,
  Database,
  Laptop,
  Network as NetworkIcon,
  Pause,
  Play,
  ScanSearch,
  Server,
  ShieldAlert,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type NodeTone = 'firewall' | 'scanner' | 'soc' | 'red-team' | 'protected' | 'core';
type NodeSpec = { x: number; y: number; label: string; detail?: string; icon: LucideIcon; tone?: NodeTone };
type Geometry = {
  viewBox: string;
  block: { x: number; y: number };
  nodes: NodeSpec[];
  zoneLines: string[];
  zoneLabels: { x: number; y: number; text: string }[];
  incoming: string[];
  redTeam: string;
  outbound: string[];
  scans: string[];
  telemetry: string[];
};

const desktop: Geometry = {
  viewBox: '0 0 1000 520',
  block: { x: 239, y: 251 },
  zoneLines: ['M175 45 V500', 'M372 45 V500', 'M565 45 V500', 'M790 45 V500'],
  zoneLabels: [
    { x: 18, y: 26, text: 'EXTERNAL / RED TEAM' },
    { x: 205, y: 26, text: 'NETWORK PERIMETER' },
    { x: 400, y: 26, text: 'SOC / DETECTION' },
    { x: 585, y: 26, text: 'CLOUD / APP / AI CONTROLS' },
    { x: 825, y: 26, text: 'PROTECTED ASSETS' },
  ],
  nodes: [
    { x: 75, y: 105, label: 'Red team', icon: Crosshair, tone: 'red-team' },
    { x: 75, y: 270, label: 'Workstations', icon: Laptop },
    { x: 75, y: 420, label: 'Remote users', icon: Laptop },
    { x: 275, y: 270, label: 'Firewall', icon: ShieldCheck, tone: 'firewall' },
    { x: 275, y: 105, label: 'Incident response', icon: ShieldCheck, tone: 'soc' },
    { x: 470, y: 105, label: 'Vulnerability scanner', icon: ScanSearch, tone: 'scanner' },
    { x: 470, y: 270, label: 'Core network', icon: NetworkIcon, tone: 'core' },
    { x: 470, y: 435, label: 'SOC / SIEM', detail: 'Alert triage', icon: Activity, tone: 'soc' },
    { x: 690, y: 105, label: 'Cloud posture', icon: CloudCog, tone: 'firewall' },
    { x: 690, y: 215, label: 'WAF / API gateway', icon: BrickWall, tone: 'firewall' },
    { x: 690, y: 435, label: 'AI guardrails', icon: ShieldAlert, tone: 'firewall' },
    { x: 890, y: 105, label: 'Cloud workloads', icon: Cloud, tone: 'protected' },
    { x: 890, y: 215, label: 'Apps & APIs', icon: Server, tone: 'protected' },
    { x: 890, y: 325, label: 'Database', icon: Database, tone: 'protected' },
    { x: 890, y: 435, label: 'LLM / AI agents', icon: Bot, tone: 'protected' },
  ],
  incoming: [
    'M102 270 H248',
    'M102 420 H185 Q205 420 205 400 V290 Q205 270 225 270 H248',
  ],
  redTeam: 'M102 105 H185 Q205 105 205 125 V250 Q205 270 225 270 H248',
  outbound: [
    'M302 270 H443',
    'M497 270 H580 Q600 270 600 250 V125 Q600 105 620 105 H863',
    'M497 270 H580 Q600 270 600 250 V235 Q600 215 620 215 H863',
    'M497 270 H580 Q600 270 600 290 V305 Q600 325 620 325 H863',
    'M497 270 H580 Q600 270 600 290 V415 Q600 435 620 435 H863',
  ],
  scans: [
    'M470 78 V72 Q470 62 480 62 H935 Q955 62 955 82 V85 Q955 105 935 105 H917',
    'M470 78 V72 Q470 62 480 62 H935 Q955 62 955 82 V195 Q955 215 935 215 H917',
    'M470 78 V72 Q470 62 480 62 H935 Q955 62 955 82 V305 Q955 325 935 325 H917',
    'M470 78 V72 Q470 62 480 62 H935 Q955 62 955 82 V415 Q955 435 935 435 H917',
  ],
  telemetry: [
    'M275 297 V415 Q275 435 295 435 H443',
    'M470 297 V408',
    'M663 117 H650 Q640 117 640 127 V437 Q640 447 630 447 H497',
    'M663 227 H650 Q640 227 640 237 V437 Q640 447 630 447 H497',
    'M663 447 H497',
    'M443 435 H410 Q390 435 390 415 V125 Q390 105 370 105 H302',
  ],
};

const mobile: Geometry = {
  viewBox: '0 0 420 650',
  block: { x: 176, y: 171 },
  zoneLines: ['M125 35 V630', 'M285 35 V630'],
  zoneLabels: [
    { x: 25, y: 22, text: 'EXTERNAL' },
    { x: 172, y: 22, text: 'CONTROLS' },
    { x: 325, y: 22, text: 'ASSETS' },
  ],
  nodes: [
    { x: 65, y: 65, label: 'Red team', icon: Crosshair, tone: 'red-team' },
    { x: 355, y: 65, label: 'Vuln. scanner', icon: ScanSearch, tone: 'scanner' },
    { x: 65, y: 190, label: 'Workstations', icon: Laptop },
    { x: 65, y: 320, label: 'Remote users', icon: Laptop },
    { x: 65, y: 515, label: 'SOC / SIEM', detail: 'Alert triage', icon: Activity, tone: 'soc' },
    { x: 210, y: 65, label: 'Incident response', icon: ShieldCheck, tone: 'soc' },
    { x: 210, y: 190, label: 'Firewall / WAF', icon: ShieldCheck, tone: 'firewall' },
    { x: 210, y: 320, label: 'Core network', icon: NetworkIcon, tone: 'core' },
    { x: 210, y: 450, label: 'Cloud posture', icon: CloudCog, tone: 'firewall' },
    { x: 210, y: 580, label: 'AI guardrails', icon: ShieldAlert, tone: 'firewall' },
    { x: 355, y: 190, label: 'Apps & APIs', icon: Server, tone: 'protected' },
    { x: 355, y: 320, label: 'Database', icon: Database, tone: 'protected' },
    { x: 355, y: 450, label: 'Cloud', icon: Cloud, tone: 'protected' },
    { x: 355, y: 580, label: 'AI agents', icon: Bot, tone: 'protected' },
  ],
  incoming: [
    'M92 190 H183',
    'M92 320 H130 Q150 320 150 300 V210 Q150 190 170 190 H183',
  ],
  redTeam: 'M92 65 H130 Q150 65 150 85 V170 Q150 190 170 190 H183',
  outbound: [
    'M210 217 V293',
    'M237 190 H328',
    'M237 320 H328',
    'M183 320 H178 Q168 320 168 330 V440 Q168 450 178 450 H328',
    'M183 320 H178 Q168 320 168 330 V570 Q168 580 178 580 H328',
  ],
  scans: [
    'M355 92 V163',
    'M382 65 H392 Q402 65 402 75 V310 Q402 320 392 320 H382',
    'M382 65 H392 Q402 65 402 75 V440 Q402 450 392 450 H382',
    'M382 65 H392 Q402 65 402 75 V570 Q402 580 392 580 H382',
  ],
  telemetry: [
    'M210 163 V140 Q210 130 200 130 H28 Q18 130 18 140 V505 Q18 515 28 515 H38',
    'M183 462 H140 Q120 462 120 482 V495 Q120 515 100 515 H92',
    'M183 592 H140 Q120 592 120 572 V535 Q120 515 100 515 H92',
    'M65 488 V475 Q65 465 75 465 H95 Q105 465 105 455 V115 Q105 105 115 105 H190 Q210 105 210 95 V92',
  ],
};

function Node({ node }: { node: NodeSpec }) {
  const Icon = node.icon;
  return (
    <g transform={`translate(${node.x},${node.y})`} className={`nm-node ${node.tone ? `nm-${node.tone}` : ''}`}>
      {node.tone === 'scanner' && (
        <circle className="nm-scan-ring" r="30">
          <animate attributeName="r" values="30;43" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".55;0" dur="2.8s" repeatCount="indefinite" />
        </circle>
      )}
      {node.tone === 'soc' && (
        <circle className="nm-soc-ring" r="31">
          <animate attributeName="r" values="31;39;31" dur="4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values=".15;.45;.15" dur="4s" repeatCount="indefinite" />
        </circle>
      )}
      <rect x="-27" y="-27" width="54" height="54" rx="6" />
      <Icon x="-12" y="-12" width="24" height="24" aria-hidden="true" />
      <text y="45" textAnchor="middle">{node.label}</text>
      {node.detail && <text y="60" textAnchor="middle">{node.detail}</text>}
    </g>
  );
}

function Packet({ path, className, duration, offset = 0, fade = false }: {
  path: string;
  className: string;
  duration: number;
  offset?: number;
  fade?: boolean;
}) {
  return (
    <circle r="3.4" className={className}>
      <animateMotion dur={`${duration}s`} begin={`${offset}s`} repeatCount="indefinite" path={path} />
      {fade && (
        <animate
          attributeName="opacity"
          values="0;1;1;0;0"
          keyTimes="0;.06;.72;.88;1"
          dur={`${duration}s`}
          begin={`${offset}s`}
          repeatCount="indefinite"
        />
      )}
    </circle>
  );
}

function Topology({ compact, paused }: { compact: boolean; paused: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
  const geometry = compact ? mobile : desktop;

  useEffect(() => {
    const update = () => {
      const svg = ref.current;
      if (!svg) return;
      if (paused || document.hidden) svg.pauseAnimations();
      else svg.unpauseAnimations();
    };
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, [paused]);

  return (
    <svg
      ref={ref}
      className={`nm-topology ${compact ? 'nm-mobile' : 'nm-desktop'}`}
      viewBox={geometry.viewBox}
      role="img"
      aria-label="Animated security model showing red-team probes and normal traffic crossing a firewall, traffic passing cloud posture, web application firewall and AI guardrail controls to reach cloud, application, database and AI assets, vulnerability scans across those assets, and telemetry flowing to SOC / SIEM for alert triage and incident response"
    >
      <g className="nm-zones" fill="none" aria-hidden="true">
        {geometry.zoneLines.map(path => <path key={path} d={path} />)}
      </g>
      <g className="nm-zone-labels" aria-hidden="true">
        {geometry.zoneLabels.map(label => <text key={label.text} x={label.x} y={label.y}>{label.text}</text>)}
      </g>
      <g className="nm-links" fill="none">
        {geometry.incoming.map(path => <path key={path} d={path} />)}
        {geometry.outbound.map(path => <path key={path} d={path} />)}
      </g>
      <g className="nm-links nm-red-links" fill="none"><path d={geometry.redTeam} /></g>
      <g className="nm-links nm-scan-links" fill="none">
        {geometry.scans.map(path => <path key={path} d={path} />)}
      </g>
      <g className="nm-links nm-telemetry-links" fill="none">
        {geometry.telemetry.map(path => <path key={path} d={path} />)}
      </g>

      <g className="nm-traffic" aria-hidden="true">
        {geometry.incoming.map((path, index) => (
          <g key={path}>
            <Packet path={path} className="nm-packet" duration={4.5} offset={-index * 1.7} />
            <Packet path={path} className="nm-packet" duration={4.5} offset={-index * 1.7 - 2.25} />
          </g>
        ))}
        {geometry.outbound.map((path, index) => (
          <g key={path}>
            <Packet path={path} className="nm-packet" duration={5} offset={-index * 1.2} />
            <Packet path={path} className="nm-packet" duration={5} offset={-index * 1.2 - 2.5} />
          </g>
        ))}
        {[0, 1, 2].map(index => (
          <Packet key={index} path={geometry.redTeam} className="nm-packet nm-packet-red" duration={5.5} offset={-index * 1.8} fade />
        ))}
        {geometry.scans.map((path, index) => (
          <g key={path}>
            <Packet path={path} className="nm-packet nm-packet-scan" duration={6} offset={-index * 1.4} />
            <Packet path={path} className="nm-packet nm-packet-scan" duration={6} offset={-index * 1.4 - 3} />
          </g>
        ))}
        {geometry.telemetry.map((path, index) => (
          <Packet key={path} path={path} className="nm-packet nm-signal" duration={3.8} offset={-index * 0.9} />
        ))}
      </g>

      {geometry.nodes.map(node => <Node key={node.label} node={node} />)}
      <g className="nm-block" transform={`translate(${geometry.block.x},${geometry.block.y})`} aria-hidden="true">
        <path d="M-4 -4 L4 4 M4 -4 L-4 4" />
        <animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.65;.75;.9;1" dur="3s" repeatCount="indefinite" />
      </g>
    </svg>
  );
}

export default function NetworkMap() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPaused(preference.matches);
    const update = () => setPaused(preference.matches);
    preference.addEventListener('change', update);
    return () => preference.removeEventListener('change', update);
  }, []);
  return (
    <section className="nm-section" aria-labelledby="network-title"><div className="wrap">
      <div className="nm-heading">
        <div><p className="fr-mono nm-eyebrow">SOC, network, cloud, application &amp; AI security</p><h2 id="network-title">Network defence in motion</h2></div>
        <Button variant="ghost" size="icon" className="nm-control" aria-label={paused ? 'Play network animation' : 'Pause network animation'} title={paused ? 'Play network animation' : 'Pause network animation'} onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</Button>
      </div>
      <div className="nm-map" data-paused={paused}><Topology compact={false} paused={paused} /><Topology compact paused={paused} /></div>
      <div className="nm-legend">
        <span><i />Normal traffic</span>
        <span className="nm-legend-threat"><i />Red-team probes</span>
        <span className="nm-legend-scan"><i />Vulnerability scans</span>
        <span className="nm-legend-signal"><i />SOC detection &amp; response</span>
      </div>
    </div></section>
  );
}
