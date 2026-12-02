import { describe, expect, it } from 'vitest';
import { blockPacket, newDefenseState, tickDefense } from '../portfolio/site/packet-defender';

describe('Packet Defender', () => {
  const playing = () => ({ ...newDefenseState(), phase: 'playing' as const });
  it('awards 10 points for blocking a malicious packet', () => {
    const result = blockPacket({ ...playing(), packets: [{ id: 1, lane: 0, malicious: true, progress: 0.5 }] }, 1);
    expect(result.score).toBe(10);
    expect(result.integrity).toBe(3);
    expect(result.packets).toHaveLength(0);
  });
  it('awards 5 points when a safe packet reaches the server', () => {
    expect(tickDefense({ ...playing(), packets: [{ id: 1, lane: 0, malicious: false, progress: 0.99 }] }, 0.1).score).toBe(5);
  });
  it('loses integrity when safe traffic is blocked', () => {
    expect(blockPacket({ ...playing(), packets: [{ id: 1, lane: 0, malicious: false, progress: 0.5 }] }, 1).integrity).toBe(2);
  });
  it('ends after three threats breach the server', () => {
    const result = tickDefense({ ...playing(), packets: [1, 2, 3].map(id => ({ id, lane: 0, malicious: true, progress: 0.99 })) }, 0.1);
    expect(result.integrity).toBe(0);
    expect(result.phase).toBe('over');
  });
  it('ends a round at 45 seconds', () => {
    expect(tickDefense({ ...playing(), elapsed: 44.95 }, 0.1).phase).toBe('over');
  });
  it('does not move packets or change time while paused', () => {
    const state = { ...playing(), phase: 'paused' as const };
    expect(tickDefense(state, 1)).toBe(state);
    expect(blockPacket(state, 1)).toBe(state);
  });
});