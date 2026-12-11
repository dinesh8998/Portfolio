import { act, cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import ProfileTerminal from '../portfolio/site/ProfileTerminal';

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function setup(reduced = false) {
  const preference = { matches: reduced, addEventListener: vi.fn(), removeEventListener: vi.fn() };
  const frames = new Map<number, FrameRequestCallback>();
  let id = 0;
  vi.stubGlobal('matchMedia', () => preference);
  vi.stubGlobal('requestAnimationFrame', (callback: FrameRequestCallback) => { frames.set(++id, callback); return id; });
  vi.stubGlobal('cancelAnimationFrame', (key: number) => { frames.delete(key); });
  const view = render(<ProfileTerminal />);
  const tick = (now: number) => act(() => {
    const pending = [...frames.values()]; frames.clear();
    pending.forEach(callback => callback(now));
  });
  const typed = () => view.container.querySelector('.fr-terminal__typed')?.textContent;
  return { preference, frames, view, tick, typed };
}

describe('Profile terminal motion', () => {
  it('types steadily from elapsed time and finishes without another frame', () => {
    const { tick, typed, frames } = setup();
    expect(typed()).toBe('');
    tick(100); tick(250);
    expect(typed()).toBe('S');
    tick(310);
    expect(typed()).toBe('Sen');
    tick(5000);
    expect(typed()).toBe('Senior AI SOC Analyst');
    expect(frames.size).toBe(0);
  });

  it('shows all facts immediately without scheduling typing for reduced motion', () => {
    const { typed, frames } = setup(true);
    expect(typed()).toBe('Senior AI SOC Analyst');
    expect(frames.size).toBe(0);
  });

  it('stops active typing when reduced motion is enabled and never replays it', () => {
    const { preference, tick, typed, frames } = setup();
    tick(100); tick(250);
    const change = preference.addEventListener.mock.calls[0]?.[1] as () => void;
    act(() => { preference.matches = true; change(); });
    expect(typed()).toBe('Senior AI SOC Analyst');
    expect(frames.size).toBe(0);
    act(() => { preference.matches = false; change(); });
    expect(frames.size).toBe(0);
  });

  it('cancels pending animation and removes the preference listener on unmount', () => {
    const { view, frames, preference } = setup();
    view.unmount();
    expect(frames.size).toBe(0);
    expect(preference.removeEventListener).toHaveBeenCalledWith('change', preference.addEventListener.mock.calls[0]?.[1]);
  });
});