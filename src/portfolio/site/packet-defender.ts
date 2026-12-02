export type Packet = { id: number; lane: number; malicious: boolean; progress: number };
export type DefenseState = { packets: Packet[]; score: number; integrity: number; elapsed: number; spawnClock: number; nextId: number; phase: 'ready' | 'playing' | 'paused' | 'over' };
export const ROUND_SECONDS = 45;
export function newDefenseState(): DefenseState {
  return { packets: [], score: 0, integrity: 3, elapsed: 0, spawnClock: 0, nextId: 1, phase: 'ready' };
}
export function blockPacket(state: DefenseState, id: number): DefenseState {
  if (state.phase !== 'playing') return state;
  const packet = state.packets.find(p => p.id === id);
  if (!packet) return state;
  const integrity = state.integrity - (packet.malicious ? 0 : 1);
  return { ...state, packets: state.packets.filter(p => p.id !== id), score: state.score + (packet.malicious ? 10 : 0), integrity, phase: integrity <= 0 ? 'over' : state.phase };
}
export function tickDefense(state: DefenseState, dt: number, random = Math.random): DefenseState {
  if (state.phase !== 'playing') return state;
  const elapsed = Math.min(ROUND_SECONDS, state.elapsed + dt);
  const speed = 0.17 + elapsed * 0.002;
  const moved = state.packets.map(p => ({ ...p, progress: p.progress + dt * speed }));
  const arrived = moved.filter(p => p.progress >= 1);
  const integrity = Math.max(0, state.integrity - arrived.filter(p => p.malicious).length);
  const score = state.score + arrived.filter(p => !p.malicious).length * 5;
  let spawnClock = state.spawnClock + dt;
  let nextId = state.nextId;
  const packets = moved.filter(p => p.progress < 1);
  if (spawnClock >= Math.max(0.65, 1.1 - elapsed * 0.008)) {
    packets.push({ id: nextId++, lane: Math.min(3, Math.floor(random() * 4)), malicious: random() < 0.55, progress: 0 });
    spawnClock = 0;
  }
  return { ...state, packets, integrity, score, elapsed, spawnClock, nextId, phase: integrity <= 0 || elapsed >= ROUND_SECONDS ? 'over' : 'playing' };
}