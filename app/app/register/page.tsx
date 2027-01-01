"use client";

import { useState, FormEvent } from "react";
import Link from "next/link";

type RegisteredServer = {
  id: string;
  name: string;
  host: string;
  port: number;
  edition: "Java" | "Bedrock";
  language: string;
  country: string;
  gamemodes: string[];
};

const ALL_GAMEMODES = [
  "Survival",
  "Economy",
  "Skyblock",
  "Minigames",
  "Practice",
  "Creative",
];

export default function RegisterServerPage() {
  const [name, setName] = useState("");
  const [host, setHost] = useState("");
  const [port, setPort] = useState("25565");
  const [edition, setEdition] = useState<"Java" | "Bedrock">("Java");
  const [language, setLanguage] = useState("English");
  const [country, setCountry] = useState("India");
  const [selectedModes, setSelectedModes] = useState<string[]>([
    "Economy",
    "Minigames",
  ]);
  const [submittedList, setSubmittedList] = useState<RegisteredServer[]>([]);
  const [message, setMessage] = useState("");

  function toggleMode(mode: string) {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setMessage("");

    const cleanName = name.trim();
    const cleanHost = host.trim();
    const numericPort = Number(port);

    if (!cleanName || !cleanHost) {
      setMessage("Please enter both a server name and a server address/IP.");
      return;
    }

    if (!Number.isInteger(numericPort) || numericPort < 1 || numericPort > 65535) {
      setMessage("Port must be a number between 1 and 65535.");
      return;
    }

    const newServer: RegisteredServer = {
      id: `${Date.now()}`,
      name: cleanName,
      host: cleanHost,
      port: numericPort,
      edition,
      language: language.trim() || "English",
      country: country.trim() || "Global",
      gamemodes: selectedModes,
    };

    setSubmittedList((prev) => [newServer, ...prev]);
    setMessage(`Added "${cleanName}" to your preview list.`);
    setName("");
    setHost("");
  }

  return (
    <main className="min-h-screen bg-[#050918] text-white px-4 py-6">
      <div className="max-w-md mx-auto space-y-5">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="text-xs text-blue-400 hover:underline"
          >
            ← Back to Rankings
          </Link>
          <Link
            href="/server/qfiesmp"
            className="text-xs text-slate-400 hover:text-white"
          >
            Sample Stats →
          </Link>
        </div>

        <header className="space-y-1">
          <h1 className="text-2xl font-bold">Register a Server</h1>
          <p className="text-sm text-slate-400">
            Add your Minecraft server details to track stats and rankings.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-white/10 bg-[#0b132b] p-4 space-y-4"
        >
          <div>
            <label className="block text-xs text-slate-300 mb-1">
              Server Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. QfieSMP"
              className="w-full rounded-xl border border-white/15 bg-[#060b1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2">
              <label className="block text-xs text-slate-300 mb-1">
                Server IP / Domain *
              </label>
              <input
                type="text"
                value={host}
                onChange={(e) => setHost(e.target.value)}
                placeholder="play.example.com"
                className="w-full rounded-xl border border-white/15 bg-[#060b1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Port
              </label>
              <input
                type="number"
                value={port}
                onChange={(e) => setPort(e.target.value)}
                placeholder="25565"
                className="w-full rounded-xl border border-white/15 bg-[#060b1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1.5">
              Edition
            </label>
            <div className="grid grid-cols-2 gap-2.5">
              {(["Java", "Bedrock"] as const).map((item) => {
                const active = edition === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setEdition(item);
                      if (item === "Bedrock" && port === "25565") {
                        setPort("19132");
                      } else if (item === "Java" && port === "19132") {
                        setPort("25565");
                      }
                    }}
                    className={`rounded-xl border py-2 text-sm font-medium ${
                      active
                        ? "border-blue-400 bg-blue-600/25 text-white"
                        : "border-white/10 bg-[#060b1d] text-slate-400"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Language
              </label>
              <input
                type="text"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                placeholder="English"
                className="w-full rounded-xl border border-white/15 bg-[#060b1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs text-slate-300 mb-1">
                Country
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="India"
                className="w-full rounded-xl border border-white/15 bg-[#060b1d] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-slate-300 mb-1.5">
              Game modes
            </label>
            <div className="flex flex-wrap gap-2">
              {ALL_GAMEMODES.map((mode) => {
                const active = selectedModes.includes(mode);
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => toggleMode(mode)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
                      active
                        ? "border-sky-400 bg-sky-500/20 text-sky-200"
                        : "border-white/10 bg-[#060b1d] text-slate-400"
                    }`}
                  >
                    {mode}
                  </button>
                );
              })}
            </div>
          </div>

          {message && (
            <p className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 text-xs text-sky-200">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-blue-600 py-3 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Submit Server
          </button>
        </form>

        {submittedList.length > 0 && (
          <section className="rounded-2xl border border-white/10 bg-[#0b132b] p-4 space-y-3">
            <h2 className="text-sm font-semibold text-slate-200">
              Submitted in this session
            </h2>
            <div className="space-y-2.5">
              {submittedList.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-white/10 bg-[#060b1d] p-3 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-sm text-white">
                      {item.name}
                    </span>
                    <span className="rounded bg-white/10 px-2 py-0.5">
                      {item.edition}
                    </span>
                  </div>
                  <div className="text-slate-400">
                    {item.host}:{item.port} • {item.country} • {item.language}
                  </div>
                  {item.gamemodes.length > 0 && (
                    <div className="text-blue-300">
                      Modes: {item.gamemodes.join(", ")}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
