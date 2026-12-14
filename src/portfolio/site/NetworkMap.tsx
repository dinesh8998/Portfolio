import { useEffect, useRef, useState } from 'react';
import {
  Activity,
  Cloud,
  Crosshair,
  Database,
  Laptop,
  Network as NetworkIcon,
  Pause,
  Play,
  ScanSearch,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

type NodeTone = 'firewall' | 'scanner' | 'soc' | 'red-team' | 'protected' | 'core';
type NodeSpec = { x: number; y: number; label: string; icon: LucideIcon; tone?: NodeTone };
type Geometry = {
  viewBox: string;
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
  viewBox: '0 0 1000 470',
  zoneLines: ['M180 45 V440', 'M405 45 V440', 'M680 45 V440'],
  zoneLabels: [
    { x: 30, y: 26, text: 'EXTERNAL / RED TEAM' },
    { x: 255, y: 26, text: 'PERIMETER' },
    { x: 465, y: 26, text: 'SECURITY OPERATIONS' },
    { x: 785, y: 26, text: 'PROTECTED ASSETS' },
  ],
  nodes: [
    { x: 75, y: 90, label: 'Red team', icon: Crosshair, tone: 'red-team' },
    { x: 75, y: 245, label: 'Workstations', icon: Laptop },
    { x: 75, y: 380, label: 'Remote users', icon: Laptop },
    { x: 300, y: 245, label: 'Firewall', icon: ShieldCheck, tone: 'firewall' },
    { x: 500, y: 75, label: 'Vulnerability scanner', icon: ScanSearch, tone: 'scanner' },
    { x: 500, y: 245, label: 'Core network', icon: NetworkIcon, tone: 'core' },
    { x: 500, y: 390, label: 'SOC / SIEM', icon: Activity, tone: 'soc' },
    { x: 850, y: 75, label: 'Cloud workloads', icon: Cloud, tone: 'protected' },
    { x: 850, y: 245, label: 'Application server', icon: Server, tone: 'protected' },
    { x: 850, y: 390, label: 'Database', icon: Database, tone: 'protected' },
  ],
  incoming: [
    'M102 245 H273',
    'M102 380 H190 Q210 380 210 360 V265 Q210 245 230 245 H273',
  ],
  redTeam: 'M102 90 H190 Q210 90 210 110 V225 Q210 245 230 245 H273',
  outbound: [
    'M527 245 H640 Q660 245 660 225 V95 Q660 75 680 75 H823',
    'M527 245 H823',
    'M527 245 H640 Q660 245 660 265 V370 Q660 390 680 390 H823',
  ],
  scans: [
    'M527 75 H823',
    'M500 102 V130 Q500 150 520 150 H830 Q850 150 850 170 V218',
    'M500 102 V120 Q500 140 480 140 H450 Q430 140 430 160 V370 Q430 390 450 390 H823',
  ],
  telemetry: [
    'M300 272 V330 Q300 350 320 350 H450 Q470 350 470 370 V390 H473',
    'M500 272 V363',
    'M850 272 V340 Q850 360 830 360 H580 Q560 360 560 390 H527',
  ],
};

const mobile: Geometry = {
  viewBox: '0 0 420 580',
  zoneLines: ['M130 35 V550', 'M285 35 V550'],
  zoneLabels: [
    { x: 25, y: 22, text: 'EXTERNAL' },
    { x: 175, y: 22, text: 'DEFENCE' },
    { x: 320, y: 22, text: 'ASSETS' },
  ],
  nodes: [
    { x: 65, y: 65, label: 'Red team', icon: Crosshair, tone: 'red-team' },
    { x: 355, y: 65, label: 'Vuln. scanner', icon: ScanSearch, tone: 'scanner' },
    { x: 65, y: 190, label: 'Workstations', icon: Laptop },
    { x: 65, y: 320, label: 'Remote users', icon: Laptop },
    { x: 210, y: 190, label: 'Firewall', icon: ShieldCheck, tone: 'firewall' },
    { x: 355, y: 190, label: 'App server', icon: Server, tone: 'protected' },
    { x: 210, y: 320, label: 'Core network', icon: NetworkIcon, tone: 'core' },
    { x: 355, y: 320, label: 'Database', icon: Database, tone: 'protected' },
    { x: 355, y: 450, label: 'Cloud', icon: Cloud, tone: 'protected' },
    { x: 210, y: 500, label: 'SOC / SIEM', icon: Activity, tone: 'soc' },
  ],
  incoming: [
    'M92 190 H183',
    'M92 320 H135 Q155 320 155 300 V210 Q155 190 175 190 H183',
  ],
  redTeam: 'M92 65 H140 Q160 65 160 85 V170 Q160 190 183 190',
  outbound: [
    'M237 190 H328',
    'M237 320 H328',
    'M210 347 V390 Q210 410 230 410 H335 Q355 410 355 423',
  ],
  scans: [
    'M355 92 V163',
    'M355 92 V120 Q355 140 375 140 H390 V300 Q390 320 382 320',
    'M355 92 V120 Q355 140 375 140 H400 V430 Q400 450 382 450',
  ],
  telemetry: [
    'M210 217 V250 Q210 270 190 270 H180 V480 Q180 500 183 500',
    'M210 347 V473',
    'M355 347 V380 Q355 400 335 400 H260 Q240 400 240 420 V473',
    'M355 477 V520 Q355 540 335 540 H237',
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
      aria-label="Animated security model showing red-team probes and normal traffic crossing a firewall, vulnerability scans across cloud, application and database assets, and telemetry flowing to a SOC and SIEM"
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
      <g className="nm-block" transform={compact ? 'translate(176,171)' : 'translate(264,226)'} aria-hidden="true">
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
        <div><p className="fr-mono nm-eyebrow">Network, cloud, application &amp; AI security</p><h2 id="network-title">Network defence in motion</h2></div>
        <Button variant="ghost" size="icon" className="nm-control" aria-label={paused ? 'Play network animation' : 'Pause network animation'} title={paused ? 'Play network animation' : 'Pause network animation'} onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</Button>
      </div>
      <div className="nm-map" data-paused={paused}><Topology compact={false} paused={paused} /><Topology compact paused={paused} /></div>
      <div className="nm-legend">
        <span><i />Normal traffic</span>
        <span className="nm-legend-threat"><i />Red-team probes</span>
        <span className="nm-legend-scan"><i />Vulnerability scans</span>
        <span className="nm-legend-signal"><i />Detection telemetry</span>
      </div>
    </div></section>
  );
}
