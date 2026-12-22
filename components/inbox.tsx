"use client"

import { useState, type FormEvent } from "react"
import { useHydrated } from "@/lib/use-hydrated"

type Msg = { id: string; created_at: string; name: string; email: string; message: string }

// The password is kept only in memory for this tab: never in storage or the URL.
export function Inbox() {
  const [password, setPassword] = useState("")
  const [msgs, setMsgs] = useState<Msg[] | null>(null)
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)
  const ready = useHydrated()

  async function load(e?: FormEvent) {
    e?.preventDefault()
    setLoading(true)
    setError("")
    try {
      const res = await fetch("/api/py/inbox", { headers: { Authorization: `Bearer ${password}` }, cache: "no-store" })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || "Couldn't load messages.")
      setMsgs(data.messages)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Couldn't load messages.")
    } finally {
      setLoading(false)
    }
  }

  if (!msgs)
    return (
      <form onSubmit={load} method="post" className="grid max-w-sm gap-3" data-ready={ready || undefined}>
        <label htmlFor="inbox-pw" className="text-sm font-medium">
          Inbox password
        </label>
        <input id="inbox-pw" type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="rounded-xl border border-white/15 bg-night-2 px-4 py-3 text-[16px] outline-none focus:border-signal" />
        <button disabled={loading || !password} className="min-h-11 rounded-full bg-signal px-6 font-semibold text-white disabled:opacity-60">
          {loading ? "Opening…" : "Open inbox"}
        </button>
        {error && (
          <p role="alert" className="text-sm text-[#ff8a8e]">
            {error}
          </p>
        )}
      </form>
    )

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="text-mist">
          {msgs.length} message{msgs.length === 1 ? "" : "s"}
        </p>
        <button onClick={() => load()} className="min-h-11 rounded-full border border-white/20 px-5 text-sm font-semibold hover:bg-white/5">
          {loading ? "Refreshing…" : "Refresh"}
        </button>
      </div>
      {msgs.length === 0 && <p className="mt-8 text-mist">No messages yet.</p>}
      <ul className="mt-6 grid gap-4">
        {msgs.map((m) => (
          <li key={m.id} className="rounded-2xl border border-border bg-night-2 p-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-semibold">{m.name}</p>
              <time className="font-mono text-xs text-mist" dateTime={m.created_at}>
                {new Date(m.created_at).toLocaleString()}
              </time>
            </div>
            <a href={`mailto:${encodeURIComponent(m.email)}`} className="text-sm text-signal underline-offset-4 hover:underline">
              {m.email}
            </a>
            {/* rendered as text: React escapes it, so HTML in a message can't run */}
            <p className="mt-3 whitespace-pre-wrap break-words text-[15px] text-foreground/85">{m.message}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
