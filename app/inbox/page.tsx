import type { Metadata } from "next"
import { Inbox } from "@/components/inbox"

export const metadata: Metadata = {
  title: "Inbox",
  robots: { index: false, follow: false },
}

export default function InboxPage() {
  return (
    <main className="min-h-svh px-[var(--gutter)] py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-[clamp(28px,4vw,40px)] font-bold tracking-[-0.02em]">Messages</h1>
        <p className="mt-2 text-mist">Private. Messages sent through the contact form on the portfolio.</p>
        <div className="mt-8">
          <Inbox />
        </div>
      </div>
    </main>
  )
}
