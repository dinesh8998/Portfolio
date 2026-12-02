import { useEffect, useState } from 'react';
import { CircleCheck, Play, Pause, RotateCcw, Shield, ShieldAlert, Server, TriangleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { blockPacket, newDefenseState, ROUND_SECONDS, tickDefense } from './packet-defender';

export default function PacketDefender() {
  const [game, setGame] = useState(newDefenseState);
  const [best, setBest] = useState(0);
  useEffect(() => {
    try { setBest(Number(localStorage.getItem('dk-packet-best')) || 0); } catch { /* Storage is optional. */ }
  }, []);
  useEffect(() => {
    if (game.phase !== 'over') return;
    setBest(previous => {
      const score = Math.max(previous, game.score);
      try { localStorage.setItem('dk-packet-best', String(score)); } catch { /* Storage is optional. */ }
      return score;
    });
  }, [game.phase, game.score]);
  useEffect(() => {
    if (game.phase !== 'playing') return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const dt = Math.min((now - previous) / 1000, 0.1);
      previous = now;
      setGame(state => tickDefense(state, dt));
    }, 40);
    const visibility = () => { if (document.hidden) setGame(state => ({ ...state, phase: state.phase === 'playing' ? 'paused' : state.phase })); };
    document.addEventListener('visibilitychange', visibility);
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', visibility); };
  }, [game.phase]);
  const start = () => setGame({ ...newDefenseState(), phase: 'playing' });
  const paused = game.phase === 'paused';
  return (
    <section className="pd-section" aria-labelledby="packet-title"><div className="wrap">
      <div className="pd-heading"><div><p className="fr-mono pd-eyebrow">Security arcade</p><h2 id="packet-title">Packet Defender</h2></div><Shield aria-hidden="true" /></div>
      <div className="pd-game">
        <div className="pd-toolbar">
          <dl className="pd-stats"><div><dt>Score</dt><dd>{game.score.toString().padStart(3, '0')}</dd></div><div><dt>Time</dt><dd>{Math.ceil(ROUND_SECONDS - game.elapsed)}s</dd></div><div><dt>Integrity</dt><dd>{game.integrity}/3</dd></div><div><dt>Best</dt><dd>{best}</dd></div></dl>
          <div className="pd-actions">
            {(game.phase === 'playing' || paused) && <Button variant="ghost" size="icon" className="pd-control" title={paused ? 'Resume game' : 'Pause game'} aria-label={paused ? 'Resume game' : 'Pause game'} onClick={() => setGame(state => ({ ...state, phase: paused ? 'playing' : 'paused' }))}>{paused ? <Play /> : <Pause />}</Button>}
            {game.phase !== 'ready' && <Button variant="ghost" size="icon" className="pd-control" title="Restart game" aria-label="Restart game" onClick={start}><RotateCcw /></Button>}
          </div>
        </div>
        <div className="pd-arena" role="group" aria-label="Packet traffic" onKeyDown={event => {
          const lane = Number(event.key) - 1;
          if (lane < 0 || lane > 3) return;
          setGame(state => { const packet = state.packets.filter(p => p.lane === lane).sort((a, b) => b.progress - a.progress)[0]; return packet ? blockPacket(state, packet.id) : state; });
        }} tabIndex={0}>
          <div className="pd-network-label fr-mono"><span>Incoming traffic</span><span>Protected server <Server size={14} /></span></div>
          <div className="pd-lanes">{[0, 1, 2, 3].map(lane => <div key={lane} className="pd-lane"><span className="pd-lane-number fr-mono">0{lane + 1}</span><Shield className="pd-server" aria-hidden="true" />
            {game.packets.filter(p => p.lane === lane).map(packet => <Button key={packet.id} variant="ghost" className={`pd-packet ${packet.malicious ? 'pd-threat' : 'pd-safe'}`} style={{ left: `${6 + packet.progress * 80}%` }} aria-label={`${packet.malicious ? 'Malicious' : 'Safe'} packet ${packet.id}`} disabled={game.phase !== 'playing'} onClick={() => setGame(state => blockPacket(state, packet.id))}>{packet.malicious ? <TriangleAlert /> : <CircleCheck />}</Button>)}
          </div>)}</div>
          {game.phase !== 'playing' && <div className="pd-overlay"><div className="pd-overlay-content">
            <ShieldAlert className="pd-emblem" aria-hidden="true" />
            <h3>{game.phase === 'ready' ? 'Hold the line.' : paused ? 'Traffic paused' : game.integrity > 0 ? 'Network secured.' : 'Network breached.'}</h3>
            {game.phase === 'over' && <p className="pd-result" role="status">{game.score} points · {Math.floor(game.elapsed)} seconds defended</p>}
            <Button className="fr-btn fr-btn--primary pd-start" onClick={paused ? () => setGame(state => ({ ...state, phase: 'playing' })) : start}><Play />{paused ? 'Resume' : game.phase === 'over' ? 'Play again' : 'Start game'}</Button>
          </div></div>}
        </div>
        <div className="pd-legend"><span><TriangleAlert size={16} className="pd-threat-icon" /> Block threats</span><span><CircleCheck size={16} className="pd-safe-icon" /> Let safe traffic through</span><span className="fr-mono">45-second round</span></div>
      </div>
    </div></section>
  );
}