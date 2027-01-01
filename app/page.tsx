"use client";

import { useState } from "react";
import Link from "next/link";

type RangeKey = "24 h" | "7 days" | "30 days" | "1 year" | "All";

type Point = {
  label: string;
  players: number;
  comparePlayers?: number;
};

const SERIES_BY_RANGE: Record<RangeKey, Point[]> = {
  "24 h": [
    { label: "00:00", players: 42, comparePlayers: 30 },
    { label: "04:00", players: 24, comparePlayers: 20 },
    { label: "08:00", players: 58, comparePlayers: 45 },
    { label: "12:00", players: 96, comparePlayers: 70 },
    { label: "16:00", players: 128, comparePlayers: 88 },
    { label: "20:00", players: 145, comparePlayers: 95 },
    { label: "Now", players: 109, comparePlayers: 78 },
  ],
  "7 days": [
    { label: "Day 1", players: 125, comparePlayers: 80 },
    { label: "Day 2", players: 45, comparePlayers: 40 },
    { label: "Day 3", players: 138, comparePlayers: 92 },
    { label: "28 Dec", players: 118, comparePlayers: 85 },
    { label: "Day 5", players: 52, comparePlayers: 44 },
    { label: "Day 6", players: 136, comparePlayers: 90 },
    { label: "Day 7", players: 109, comparePlayers: 78 },
  ],
  "30 days": [
    { label: "Week 1", players: 88, comparePlayers: 65 },
    { label: "Week 2", players: 112, comparePlayers: 76 },
    { label: "Week 3", players: 95, comparePlayers: 72 },
    { label: "Week 4", players: 109, comparePlayers: 78 },
  ],
  "1 year": [
    { label: "Q1", players: 54, comparePlayers: 40 },
    { label: "Q2", players: 68, comparePlayers: 52 },
    { label: "Q3", players: 82, comparePlayers: 61 },
    { label: "Q4", players: 109, comparePlayers: 78 },
  ],
  All: [
    { label: "Start", players: 35, comparePlayers: 28 },
    { label: "Mid", players: 79, comparePlayers: 60 },
    { label: "Current", players: 109, comparePlayers: 78 },
  ],
};

const RANGES: RangeKey[] = ["24 h", "7 days", "30 days", "1 year", "All"];

export default function ServerStatsPage() {
  const [range, setRange] = useState<RangeKey>("7 days");
  const [compare, setCompare] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [copied, setCopied] = useState(false);

  const server = {
    name: "QfieSMP",
    initials: "QFIE SMP",
    edition: "Java",
    address: "qfiesmp.in",
    onlineNow: 109,
    maxPlayers: 300,
    avg24h: 72,
    avg7d: 72,
    delta7d: "-10%",
    avg30d: "-",
    record: 169,
    recordDate: "24 Dec 2026",
    uptime7d: "99%",
    trackedSince: "21 Dec 2026",
    version: "Velocity-CTD 1.21.6-26.4.1",
    motd: "QfieSMP",
    language: "English",
    country: "India",
    gamemodes: "Economy, Minigames, Practice",
    allTimeAvg: "74 players",
    listedOn: "Minecraft-MP",
  };

  const points = SERIES_BY_RANGE[range];
  const maxVal = Math.max(
    150,
    ...points.map((p) => Math.max(p.players, compare ? p.comparePlayers ?? 0 : 0))
  );

  function buildPolyline(useCompare: boolean) {
    const width = 420;
    const height = 180;
    return points
      .map((pt, i) => {
        const x =
          points.length === 1 ? width / 2 : (i / (points.length - 1)) * width;
        const val = useCompare ? pt.comparePlayers ?? 0 : pt.players;
        const y = height - (val / maxVal) * (height - 20) - 10;
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(server.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#050918] text-white px-4 py-6">
      <div className="max-w-md mx-auto space-y-5">
        <Link
          href="/"
          className="inline-block text-xs text-blue-400 hover:underline"
        >
          ← Back to Rankings
        </Link>

        {/* Top Header + Live Cards (Sample 3) */}
        <section className="space-y-4">
          <div className="flex items-center gap-3.5">
            <div className="h-14 w-14 shrink-0 rounded-2xl bg-indigo-950 border border-indigo-500/30 flex items-center justify-center text-center text-[11px] font-extrabold leading-tight text-sky-300">
              {server.initials}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">
                {server.name}
              </h1>
              <div className="mt-1 flex items-center gap-2 text-xs">
                <span className="rounded-full bg-white/10 px-2.5 py-1 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-orange-400" />
                  {server.edition}
                </span>
                <span className="rounded-full bg-white/10 px-2.5 py-1 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  {server.onlineNow} players
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b132b] px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2.5 text-sm">
              <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
              <span className="text-slate-400">{server.edition}</span>
              <span className="font-medium text-white">{server.address}</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium hover:bg-white/15"
            >
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b132b] p-5">
            <div className="text-sm text-slate-400">Online now</div>
            <div className="mt-1 text-4xl font-bold">{server.onlineNow}</div>
            <div className="mt-1 text-sm text-slate-400">
              of {server.maxPlayers}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-2xl border border-white/10 bg-[#0b132b] p-4">
              <div className="text-xs text-slate-400">24 h average</div>
              <div className="mt-2 text-3xl font-bold">{server.avg24h}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0b132b] p-4">
              <div className="text-xs text-slate-400">7 day average</div>
              <div className="mt-2 text-3xl font-bold">{server.avg7d}</div>
              <div className="mt-1 text-xs font-medium text-rose-400">
                ▼ {server.delta7d}
              </div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0b132b] p-4">
              <div className="text-xs text-slate-400">30 days</div>
              <div className="mt-2 text-3xl font-bold">{server.avg30d}</div>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#0b132b] p-4">
              <div className="text-xs text-slate-400">Record</div>
              <div className="mt-2 text-3xl font-bold">{server.record}</div>
              <div className="mt-1 text-xs text-slate-400">
                {server.recordDate}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0b132b] p-4">
            <div className="text-xs text-slate-400">Uptime, 7 days</div>
            <div className="mt-2 text-3xl font-bold">{server.uptime7d}</div>
            <div className="mt-1 text-xs text-slate-400">
              Tracked since {server.trackedSince}
            </div>
          </div>
        </section>

        {/* Players Online Chart (Sample 2) */}
        <section className="rounded-2xl border border-white/10 bg-[#0b132b] p-4 space-y-4">
          <h2 className="text-xl font-bold">Players online</h2>

          <div className="flex items-center justify-between gap-1 rounded-full bg-[#060a19] p-1 border border-white/10 text-xs">
            {RANGES.map((item) => {
              const active = range === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRange(item)}
                  className={`rounded-full px-2.5 py-1.5 font-medium transition ${
                    active
                      ? "bg-white text-[#050918]"
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCompare((prev) => !prev)}
            className={`rounded-xl border px-4 py-2 text-xs font-medium ${
              compare
                ? "border-sky-400 bg-sky-500/20 text-sky-200"
                : "border-white/15 bg-white/5 text-white hover:bg-white/10"
            }`}
          >
            {compare ? "Comparing (On)" : "Compare"}
          </button>

          <div className="rounded-xl bg-[#070d20] p-3 border border-white/5">
            <div className="flex justify-between text-[11px] text-slate-400 mb-1">
              <span>{maxVal}</span>
              <span>{Math.round(maxVal / 2)}</span>
              <span>0</span>
            </div>

            <svg
              viewBox="0 0 420 180"
              className="w-full h-44 overflow-visible"
              role="img"
              aria-label="Players online chart"
            >
              <line
                x1="0"
                y1="10"
                x2="420"
                y2="10"
                stroke="rgba(255,255,255,0.08)"
              />
              <line
                x1="0"
                y1="90"
                x2="420"
                y2="90"
                stroke="rgba(255,255,255,0.08)"
              />
              <line
                x1="0"
                y1="170"
                x2="420"
                y2="170"
                stroke="rgba(255,255,255,0.12)"
              />

              {compare && (
                <polyline
                  fill="none"
                  stroke="#94a3b8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  points={buildPolyline(true)}
                />
              )}

              <polyline
                fill="none"
                stroke="#3b82f6"
                strokeWidth="2.5"
                points={buildPolyline(false)}
              />
            </svg>

            <div className="mt-1 flex justify-between text-xs text-slate-400">
              <span>{points[0]?.label}</span>
              <span>{points[Math.floor(points.length / 2)]?.label}</span>
              <span>{points[points.length - 1]?.label}</span>
            </div>
          </div>

          <div>
            <button
              type="button"
              onClick={() => setShowTable((prev) => !prev)}
              className="text-xs text-slate-300 hover:text-white"
            >
              {showTable ? "▾ Hide the numbers as a table" : "▸ See the numbers as a table"}
            </button>

            {showTable && (
              <div className="mt-3 overflow-x-auto rounded-xl border border-white/10">
                <table className="w-full text-left text-xs">
                  <thead className="bg-white/5 text-slate-400">
                    <tr>
                      <th className="py-2 px-3">Period</th>
                      <th className="py-2 px-3">Players</th>
                      {compare && <th className="py-2 px-3">Compare</th>}
                    </tr>
                  </thead>
                  <tbody>
                    {points.map((pt) => (
                      <tr key={pt.label} className="border-t border-white/10">
                        <td className="py-2 px-3">{pt.label}</td>
                        <td className="py-2 px-3 font-medium">{pt.players}</td>
                        {compare && (
                          <td className="py-2 px-3 text-slate-400">
                            {pt.comparePlayers ?? 0}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        {/* About This Server (Sample 1) */}
        <section className="rounded-2xl border border-white/10 bg-[#0b132b] p-5 space-y-4">
          <h2 className="text-xl font-bold">About this server</h2>

          <dl className="space-y-3.5 text-sm">
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">Version</dt>
              <dd className="text-right font-medium">{server.version}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">Message of the day</dt>
              <dd className="text-right font-medium">{server.motd}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">Language</dt>
              <dd className="text-right font-medium">{server.language}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">Country</dt>
              <dd className="text-right font-medium">{server.country}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">Game modes</dt>
              <dd className="text-right font-medium">{server.gamemodes}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">All-time average</dt>
              <dd className="text-right font-medium">{server.allTimeAvg}</dd>
            </div>
            <div className="flex items-start justify-between gap-4">
              <dt className="text-slate-400">Listed on</dt>
              <dd className="text-right font-medium underline">
                {server.listedOn}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  );
}
