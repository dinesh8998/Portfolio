import { useEffect, useState } from 'react';

const facts = [
  ['Role', 'Senior AI SOC Analyst'],
  ['Focus', 'Incident response'],
  ['Also', 'AI security automation'],
  ['Experience', '2+ years'],
] as const;
const totalCharacters = facts.reduce((total, [, value]) => total + value.length, 0);

export default function ProfileTerminal() {
  const [characters, setCharacters] = useState(totalCharacters);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => {
      clearInterval(timer);
      setCharacters(totalCharacters);
    };
    if (!preference.matches) {
      setCharacters(0);
      let count = 0;
      timer = setInterval(() => {
        count += 1;
        setCharacters(count);
        if (count >= totalCharacters) clearInterval(timer);
      }, 38);
    }
    preference.addEventListener('change', stop);
    return () => {
      clearInterval(timer);
      preference.removeEventListener('change', stop);
    };
  }, []);

  let offset = 0;
  return (
    <section className="fr-terminal" aria-label="Professional profile">
      <div className="fr-terminal__bar">
        <span aria-hidden="true">&gt;_</span>
        <span>dinesh@portfolio: ~</span>
        <span className="fr-terminal__file">profile.sh</span>
      </div>
      <div className="fr-terminal__body">
        <p className="fr-terminal__command"><span aria-hidden="true">$ </span>cat profile</p>
        <dl className="fr-terminal__facts">
          {facts.map(([label, value]) => {
            const visible = Math.max(0, Math.min(value.length, characters - offset));
            const active = characters >= offset && characters < offset + value.length;
            offset += value.length;
            return (
              <div key={label}>
                <dt>{label}<span aria-hidden="true">:</span></dt>
                <dd>
                  <span className="fr-terminal__accessible">{value}</span>
                  <span className="fr-terminal__value" aria-hidden="true">
                    <span className="fr-terminal__reserve">{value}</span>
                    <span>{value.slice(0, visible)}{active && <i className="fr-terminal__cursor" />}</span>
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
        <p className="fr-terminal__prompt" aria-hidden="true">$ <span className={characters >= totalCharacters ? 'fr-terminal__cursor' : ''} /></p>
      </div>
    </section>
  );
}