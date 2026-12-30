import type { MetadataRoute } from "next"
import { SITE_LAUNCHING_SOON } from "@/lib/site-launch"

export default function robots(): MetadataRoute.Robots {
  if (SITE_LAUNCHING_SOON) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    }
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
  }
}