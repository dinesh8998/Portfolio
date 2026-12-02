import { useEffect, useRef, useState } from 'react';
import { Laptop, Pause, Play, Radar, Server, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';

function Topology({ compact, paused }: { compact: boolean; paused: boolean }) {
  const ref = useRef<SVGSVGElement>(null);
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

  const endpoints = compact ? [[55, 58], [200, 58], [345, 58]] : [[90, 60], [90, 155], [90, 250]];
  const firewall = compact ? [200, 177] : [365, 155];
  const server = compact ? [105, 300] : [745, 155];
  const sensor = compact ? [295, 300] : [550, 60];
  const incoming = compact
    ? ['M55 82 V119 Q55 132 70 132 H180 Q200 132 200 150', 'M200 82 V150', 'M345 82 V119 Q345 132 330 132 H220 Q200 132 200 150']
    : ['M114 60 H235 Q255 60 255 80 V135 Q255 155 275 155 H338', 'M114 155 H338', 'M114 250 H235 Q255 250 255 230 V175 Q255 155 275 155 H338'];
  const outgoing = compact ? 'M200 204 V238 Q200 250 185 250 H120 Q105 250 105 270' : 'M392 155 H718';
  const detection = compact ? 'M200 204 V238 Q200 250 215 250 H280 Q295 250 295 270' : 'M392 155 H440 Q460 155 460 135 V80 Q460 60 480 60 H523';
  return (
    <svg ref={ref} className={`nm-topology ${compact ? 'nm-mobile' : 'nm-desktop'}`} viewBox={compact ? '0 0 400 360' : '0 0 860 310'} role="img" aria-label="Illustrated network traffic flowing from devices through a firewall to a protected server and threat detection system">
      <g className="nm-links" fill="none">{[...incoming, outgoing, detection].map(path => <path key={path} d={path} />)}</g>
      <g className="nm-traffic" aria-hidden="true">
        {incoming.map((path, i) => <g key={path}>
          <circle r="3.5" className="nm-packet"><animateMotion dur="4s" begin={`${-i * 1.3}s`} repeatCount="indefinite" path={path} /></circle>
          <circle r="3" className="nm-packet nm-threat"><animateMotion dur="6s" begin={`${-i * 2}s`} repeatCount="indefinite" path={path} /><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.05;.7;.85;1" dur="6s" begin={`${-i * 2}s`} repeatCount="indefinite" /></circle>
        </g>)}
        {[0, 1, 2].map(i => <circle key={i} r="3.5" className="nm-packet"><animateMotion dur="4s" begin={`${-i * 1.33}s`} repeatCount="indefinite" path={outgoing} /></circle>)}
        <circle r="3" className="nm-signal"><animateMotion dur="3s" repeatCount="indefinite" path={detection} /></circle>
      </g>
      {endpoints.map(([x = 0, y = 0], i) => <g key={i} transform={`translate(${x},${y})`} className="nm-node">
        <rect x="-24" y="-24" width="48" height="48" rx="6" /><Laptop x="-10" y="-10" width="20" height="20" />
        <text y="43" textAnchor="middle">{['Workstation', 'Remote access', 'Edge device'][i]}</text>
      </g>)}
      <g transform={`translate(${firewall[0]},${firewall[1]})`} className="nm-node nm-firewall">
        <rect x="-27" y="-27" width="54" height="54" rx="6" /><ShieldCheck x="-13" y="-13" width="26" height="26" />
        <text y="46" textAnchor="middle">Firewall</text>
        <g className="nm-block" transform="translate(-35,-20)"><path d="M-4 -4 L4 4 M4 -4 L-4 4" /><animate attributeName="opacity" values="0;0;1;0;0" keyTimes="0;.65;.75;.9;1" dur="3s" repeatCount="indefinite" /></g>
      </g>
      <g transform={`translate(${server[0]},${server[1]})`} className="nm-node nm-protected">
        <rect x="-27" y="-27" width="54" height="54" rx="6" /><Server x="-12" y="-12" width="24" height="24" /><text y="46" textAnchor="middle">Protected server</text>
      </g>
      <g transform={`translate(${sensor[0]},${sensor[1]})`} className="nm-node nm-detection">
        <rect x="-24" y="-24" width="48" height="48" rx="6" /><Radar x="-11" y="-11" width="22" height="22" /><text y="43" textAnchor="middle">Threat detection</text>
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
      <div className="nm-heading"><div><p className="fr-mono nm-eyebrow">Traffic simulation</p><h2 id="network-title">Network in motion</h2></div>
        <Button variant="ghost" size="icon" className="nm-control" aria-label={paused ? 'Play network animation' : 'Pause network animation'} title={paused ? 'Play network animation' : 'Pause network animation'} onClick={() => setPaused(value => !value)}>{paused ? <Play /> : <Pause />}</Button>
      </div>
      <div className="nm-map" data-paused={paused}><Topology compact={false} paused={paused} /><Topology compact paused={paused} /></div>
      <div className="nm-legend"><span><i />Allowed traffic</span><span className="nm-legend-threat"><i />Blocked threats</span><span className="nm-legend-signal"><i />Detection signals</span></div>
    </div></section>
  );
}