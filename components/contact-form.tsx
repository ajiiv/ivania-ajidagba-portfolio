"use client"

import { useState, type FormEvent } from "react"
import { useHydrated } from "@/lib/use-hydrated"

type Errors = Partial<Record<"name" | "email" | "message", string>>
type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string }

const EMAIL = /^[^@\s<>]{1,64}@[^@\s<>]{1,190}\.[A-Za-z]{2,24}$/

function validate(v: { name: string; email: string; message: string }): Errors {
  const e: Errors = {}
  if (!v.name.trim()) e.name = "Please tell me your name."
  else if (v.name.length > 100) e.name = "Keep your name under 100 characters."
  if (!EMAIL.test(v.email.trim())) e.email = "Enter a valid email address."
  if (v.message.trim().length < 10) e.message = "Write at least 10 characters."
  else if (v.message.length > 4000) e.message = "Keep it under 4,000 characters."
  return e
}

export function ContactForm() {
  const [values, setValues] = useState({ name: "", email: "", message: "", website: "" })
  const [errors, setErrors] = useState<Errors>({})
  const [touched, setTouched] = useState(false)
  const [state, setState] = useState<State>({ kind: "idle" })
  // Until React is running, a click would do a plain GET submit that puts the message in the URL.
  const ready = useHydrated()

  const set = (k: keyof typeof values) => (e: { target: { value: string } }) => {
    const next = { ...values, [k]: e.target.value }
    setValues(next)
    if (touched) setErrors(validate(next))
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    setTouched(true)
    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length) {
      document.getElementById(`cf-${Object.keys(found)[0]}`)?.focus()
      return
    }
    setState({ kind: "sending" })
    try {
      const res = await fetch("/api/py/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const data = await res.json().catch(() => ({}))
      if (res.ok) {
        setState({ kind: "sent" })
        setValues({ name: "", email: "", message: "", website: "" })
        setTouched(false)
      } else if (data.errors) {
        setErrors(data.errors)
        setState({ kind: "idle" })
      } else {
        setState({ kind: "error", message: data.error || "Something went wrong. Please try WhatsApp or email." })
      }
    } catch {
      setState({ kind: "error", message: "You seem to be offline. Please try again, or use WhatsApp." })
    }
  }

  const field =
    "mt-1.5 w-full rounded-xl border bg-night px-4 py-3 text-[16px] text-foreground placeholder:text-mist/60 outline-none transition-[border-color,box-shadow] duration-200 focus:border-signal focus:ring-2 focus:ring-signal/30"
  const border = (k: keyof Errors) => (errors[k] ? "border-destructive" : "border-white/15")

  return (
    <form onSubmit={onSubmit} method="post" noValidate className="grid gap-4" aria-describedby="cf-status" data-ready={ready || undefined}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium" htmlFor="cf-name">
          Name
          <input id="cf-name" name="name" autoComplete="name" value={values.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} className={`${field} ${border("name")}`} />
          {errors.name && <span id="cf-name-err" className="mt-1 block text-sm text-[#ff8a8e]">{errors.name}</span>}
        </label>
        <label className="block text-sm font-medium" htmlFor="cf-email">
          Email
          <input id="cf-email" name="email" type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} className={`${field} ${border("email")}`} />
          {errors.email && <span id="cf-email-err" className="mt-1 block text-sm text-[#ff8a8e]">{errors.email}</span>}
        </label>
      </div>
      <label className="block text-sm font-medium" htmlFor="cf-message">
        What are you building?
        <textarea id="cf-message" name="message" rows={5} value={values.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} className={`${field} ${border("message")} resize-y`} />
        {errors.message && <span id="cf-message-err" className="mt-1 block text-sm text-[#ff8a8e]">{errors.message}</span>}
      </label>
      {/* Honeypot: hidden from people and screen readers; bots fill it */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="cf-website">Website</label>
        <input id="cf-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
      </div>
      <div className="flex min-h-11 flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={!ready || state.kind === "sending"}
          className="inline-flex min-h-11 items-center rounded-full bg-signal px-6 font-semibold text-white transition-[transform,background-color,opacity] duration-200 ease-[var(--ease-out-soft)] hover:bg-[#b80f17] active:scale-[0.97] disabled:opacity-60"
        >
          {state.kind === "sending" ? "Sending…" : "Send message"}
        </button>
        <p id="cf-status" role="status" aria-live="polite" className="text-[15px]">
          {state.kind === "sent" && <span className="text-[#9ef0c4]">Thanks, your message is in. I&apos;ll reply soon.</span>}
          {state.kind === "error" && <span className="text-[#ff8a8e]">{state.message}</span>}
        </p>
      </div>
    </form>
  )
}
