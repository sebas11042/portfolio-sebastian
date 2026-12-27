const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql"

const QUERY = `
  query PortfolioGitHubData($login: String!, $prQuery: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              contributionCount
              date
            }
          }
        }
      }
      repositories(privacy: PUBLIC) {
        totalCount
      }
    }
    mergedPrs: search(query: $prQuery, type: ISSUE, first: 60) {
      issueCount
      nodes {
        ... on PullRequest {
          number
          title
          url
          mergedAt
          repository {
            name
            nameWithOwner
            owner {
              login
            }
            primaryLanguage {
              name
            }
          }
        }
      }
    }
  }
`

function inferCategory(title = "", repo = "", lang = "") {
  const hay = `${title} ${repo} ${lang}`.toLowerCase()
  if (/(auth|security|redirect|apikey|secret|access control|test|ci|harness|regression)/.test(hay)) {
    return "security"
  }
  if (/(contract|soroban|cairo|circuit|zk|vault|stellar|starknet|web3|rust|token|swap)/.test(hay)) {
    return "web3"
  }
  if (/(frontend|ui|css|navbar|dashboard|screen|page|modal|countdown|offers|react|vue|angular)/.test(hay)) {
    return "frontend"
  }
  return "backend"
}

function buildTags(category, primaryLang, repo = "") {
  const tags = []
  if (primaryLang) tags.push(primaryLang)
  const lower = repo.toLowerCase()
  if (lower.includes("stellar") && !tags.includes("Stellar")) tags.push("Stellar")
  if (category === "security" && !tags.includes("Security")) tags.push("Security")
  if (category === "backend" && !tags.includes("Backend")) tags.push("Backend")
  if (category === "frontend" && !tags.includes("UI")) tags.push("UI")
  if (category === "web3" && !tags.includes("Web3")) tags.push("Web3")
  return tags.slice(0, 3)
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET")
    return res.status(405).json({ error: "Method not allowed" })
  }

  const token = process.env.GITHUB_TOKEN
  const login = process.env.GITHUB_USERNAME || "sebas11042"

  if (!token) {
    return res.status(503).json({
      error: "GITHUB_TOKEN is not configured",
      live: false,
    })
  }

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "User-Agent": "portfolio-sebastian",
      },
      body: JSON.stringify({
        query: QUERY,
        variables: {
          login,
          prQuery: `author:${login} type:pr is:merged -user:${login} sort:updated-desc`,
        },
      }),
    })

    if (!response.ok) {
      return res.status(502).json({
        error: `GitHub API returned ${response.status}`,
        live: false,
      })
    }

    const payload = await response.json()
    if (payload.errors?.length) {
      return res.status(502).json({
        error: payload.errors[0].message,
        live: false,
      })
    }

    const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar
    const allWeeks = calendar?.weeks || []
    const last26Weeks = allWeeks
      .slice(-26)
      .map((week) => week.contributionDays.map((day) => day.contributionCount))

    const prNodes = (payload.data?.mergedPrs?.nodes || []).filter((n) => n?.url)
    const repoSet = new Set(prNodes.map((n) => n.repository?.nameWithOwner).filter(Boolean))
    const orgSet = new Set(prNodes.map((n) => n.repository?.owner?.login).filter(Boolean))

    const prs = prNodes.slice(0, 24).map((pr) => {
      const repoFull = pr.repository?.nameWithOwner || ""
      const org = pr.repository?.owner?.login || pr.repository?.name || "Open Source"
      const primaryLang = pr.repository?.primaryLanguage?.name || ""
      const category = inferCategory(pr.title, repoFull, primaryLang)

      return {
        id: `${repoFull.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${pr.number}`,
        repo: repoFull,
        org,
        number: pr.number,
        date: (pr.mergedAt || "").slice(0, 7),
        category,
        url: pr.url,
        title: {
          es: pr.title,
          en: pr.title,
        },
        tags: buildTags(category, primaryLang, repoFull),
      }
    })

    const stats = {
      annualContributions: calendar?.totalContributions ?? 0,
      mergedPrs: payload.data?.mergedPrs?.issueCount ?? prs.length,
      externalRepos: repoSet.size,
      organizations: orgSet.size,
      publicRepos: payload.data?.user?.repositories?.totalCount ?? 0,
    }

    // Cache at Vercel Edge for 1 hour; serve stale while revalidating up to 24h
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400",
    )

    return res.status(200).json({
      live: true,
      updatedAt: new Date().toISOString(),
      stats,
      weeks: last26Weeks,
      prs,
    })
  } catch (err) {
    return res.status(500).json({
      error: err?.message || "Failed to fetch GitHub data",
      live: false,
    })
  }
}
