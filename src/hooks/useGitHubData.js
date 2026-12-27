import { useEffect, useState } from "react"
import {
  contributionWeeks as fallbackWeeks,
  openSourcePrs as fallbackPrs,
  openSourceStats as fallbackStats,
} from "../data/openSourcePrs"

const curatedByUrl = new Map(fallbackPrs.map((pr) => [pr.url, pr]))

function mergeLivePrs(livePrs) {
  if (!Array.isArray(livePrs) || livePrs.length === 0) return fallbackPrs

  return livePrs.map((livePr) => {
    const curated = curatedByUrl.get(livePr.url)
    if (curated) {
      return {
        ...livePr,
        org: curated.org,
        category: curated.category,
        title: curated.title,
        summary: curated.summary,
        tags: curated.tags,
      }
    }
    return livePr
  })
}

export function useGitHubData() {
  const [data, setData] = useState({
    stats: fallbackStats,
    weeks: fallbackWeeks,
    prs: fallbackPrs,
    isLive: false,
  })

  useEffect(() => {
    const controller = new AbortController()

    fetch("/api/github", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (!payload?.live) return
        setData({
          stats: {
            annualContributions:
              payload.stats?.annualContributions ?? fallbackStats.annualContributions,
            mergedPrs: payload.stats?.mergedPrs ?? fallbackStats.mergedPrs,
            externalRepos:
              payload.stats?.externalRepos ?? fallbackStats.externalRepos,
            organizations:
              payload.stats?.organizations ?? fallbackStats.organizations,
            publicRepos: payload.stats?.publicRepos ?? fallbackStats.publicRepos,
          },
          weeks:
            Array.isArray(payload.weeks) && payload.weeks.length > 0
              ? payload.weeks
              : fallbackWeeks,
          prs: mergeLivePrs(payload.prs),
          isLive: true,
        })
      })
      .catch(() => {
        // Silently keep verified local fallback snapshot (e.g., during local vite dev)
      })

    return () => controller.abort()
  }, [])

  return data
}
