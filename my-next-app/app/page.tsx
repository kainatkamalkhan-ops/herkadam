import type { Metadata } from "next"
import { LaunchingSoon } from "@/components/launching-soon"
import { SITE_LAUNCHING_SOON } from "@/lib/site-launch"
import HomePage from "./Homepage"

export const revalidate = 120

export const metadata: Metadata = SITE_LAUNCHING_SOON
  ? {
      title: "Her Kadam — Launching soon",
      description: "Her Kadam is launching soon.",
      robots: {
        index: false,
        follow: false,
        nocache: true,
        googleBot: { index: false, follow: false, noimageindex: true },
      },
    }
  : {}

export default async function Page() {
  if (SITE_LAUNCHING_SOON) {
    return <LaunchingSoon />
  }
  return <HomePage />
}