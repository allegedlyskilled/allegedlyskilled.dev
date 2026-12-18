export const plugins = [
  {
    name: "gitsight",
    tagline: "Git inside Claude Code",
    claim:
      "A /git pane shows changes, history, branches and pull requests. You set what Claude may do in each repo, and a save point before every prompt lets you roll back what it changed.",
    finePrint:
      "It keeps the last 20 save points per repo, and it won't merge a pull request for you.",
    install: "/plugin install gitsight@allegedlyskilled",
  },
  {
    name: "threads",
    tagline: "Background threads for Claude Code",
    claim:
      "Hands longer work to background threads, so you can ask for the next thing while the last one runs. A /threads pane shows what is working, idle and resolved.",
    finePrint:
      "Threads end with the session. Two of them editing the same file can collide, unless you give each its own worktree.",
    install: "/plugin install threads@allegedlyskilled",
  },
  {
    name: "seo-ultra",
    tagline: "Technical SEO checks",
    claim:
      "Writes your search decisions to SEO.md, then checks the HTML your server actually sends. It catches leftovers like a staging noindex that shipped.",
    finePrint:
      "It has no search data, and it can't make a page rank.",
    install: "/plugin install seo-ultra@allegedlyskilled",
  },
  {
    name: "human-style",
    tagline: "Commits and pull requests in your repo's style",
    claim:
      "Makes commits, pull requests, comments and docs written with a coding agent follow the style your repo already has.",
    finePrint:
      "If a project requires you to disclose AI use, it discloses. Their policy beats its defaults.",
    install: "/plugin install human-style@allegedlyskilled",
  },
  {
    name: "changelog",
    tagline: "A changelog that keeps itself current",
    claim:
      "Keeps your changelog current without being asked, in whatever form the repo records changes, and fills in releases it missed.",
    finePrint:
      "It leaves the entry uncommitted unless you, or the repo's instructions, say to commit.",
    install: "/plugin install changelog@allegedlyskilled",
  },
];

export const otherTools = [
  {
    name: "workspaces",
    tagline: "Related git repos in one folder",
    claim:
      "A command-line tool, ws, that groups the git repos you work on together into one folder, with their env files, run logs and editor workspace, plus sandboxes for coding agents.",
    finePrint:
      "It needs Go to install. Removing a workspace stops for unpushed work, but doesn't check files git ignores.",
    install: "go install github.com/allegedlyskilled/workspaces/cmd/ws@latest",
  },
];

// Wiki topics with at least one report. The page URL is the name with hyphens.
export const topics = [
  "Agent Evals",
  "Agent Skills",
  "AI Benchmarks",
  "AI Code Review",
  "AI Interpretability",
  "Bot Traffic",
  "Model Context Protocol",
  "Model Distillation",
  "Recursive Self-Improvement",
  "Retrieval-Augmented Generation",
];
