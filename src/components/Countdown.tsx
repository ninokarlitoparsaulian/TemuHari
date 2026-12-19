"use client";

import { useEffect, useState } from "react";

type Left = { days: number; hours: number; minutes: number; seconds: number };

function diff(target: number, now: number): Left {
  const ms = Math.max(0, target - now);
  const s = Math.floor(ms / 1000);
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

// Hitung mundur ke waktu acara. Nilai awal dikosongkan agar tidak berbeda antara server dan browser.
export function Countdown({ targetIso, label }: { targetIso: string; label: string }) {
  const target = new Date(targetIso).getTime();
  const [left, setLeft] = useState<Left | null>(null);

  useEffect(() => {
    const tick = () => setLeft(diff(target, Date.now()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const items: [string, number | undefined][] = [
    ["Hari", left?.days],
    ["Jam", left?.hours],
    ["Menit", left?.minutes],
    ["Detik", left?.seconds],
  ];

  return (
    <div className="countdown">
      <p className="countdown-label">{label}</p>
      <div className="countdown-grid">
        {items.map(([name, value]) => (
          <div className="countdown-box" key={name}>
            <strong>{value === undefined ? "--" : String(value).padStart(2, "0")}</strong>
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
