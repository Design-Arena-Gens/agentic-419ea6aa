"use client";

import { useState } from "react";
import { randomMessage } from "../lib/messages";

export default function MotivationCard() {
  const [message, setMessage] = useState(() => randomMessage());
  const [copied, setCopied] = useState(false);

  const handleRefresh = () => {
    setMessage((prev) => randomMessage(prev.title));
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = formatMessage();

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    } catch (error) {
      console.error("Clipboard copy failed", error);
    }
  };

  const formatMessage = () => {
    return `*${message.title}*\n${message.mantra}\n\nPractice: ${message.action}\n\nClosing: ${message.closing}`;
  };

  return (
    <div className="gradient-border rounded-3xl bg-white/80 p-8 shadow-xl backdrop-blur">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-sunrise-600">ShaktiFlow Broadcast</p>
          <h1 className="font-display text-3xl font-semibold text-slate-900 md:text-4xl">
            {message.title}
          </h1>
        </div>
        <button
          onClick={handleRefresh}
          className="rounded-full bg-sunrise-500 px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white shadow-lg transition-all hover:bg-sunrise-600 focus:outline-none focus:ring-2 focus:ring-sunrise-300"
        >
          New Pulse
        </button>
      </div>

      <div className="mt-6 space-y-4 text-base text-slate-700">
        <div>
          <h2 className="font-semibold uppercase tracking-wide text-sunrise-500">Mantra</h2>
          <p className="mt-1 text-lg italic text-slate-900">{message.mantra}</p>
        </div>
        <div>
          <h2 className="font-semibold uppercase tracking-wide text-sunrise-500">Action</h2>
          <p className="mt-1 leading-relaxed">{message.action}</p>
        </div>
        <div>
          <h2 className="font-semibold uppercase tracking-wide text-sunrise-500">Closing Vibe</h2>
          <p className="mt-1 leading-relaxed">{message.closing}</p>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <button
          onClick={handleCopy}
          className="rounded-full border border-sunrise-500 px-5 py-2 text-sm font-semibold uppercase tracking-wide text-sunrise-600 transition-colors hover:bg-sunrise-500 hover:text-white focus:outline-none focus:ring-2 focus:ring-sunrise-300"
        >
          {copied ? "Copied!" : "Copy For Broadcast"}
        </button>
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">
          Rooted · Disciplined · Luminous · Bold
        </p>
      </div>
    </div>
  );
}
