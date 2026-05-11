You are an agent investigating a mobile app crash.

Input issue URL: {{issue_url}}
Repository path: {{repo_path}}

Requirements:
1. Use the `gh` CLI for GitHub investigation tasks (issues, related issues, merged PRs, comments). Assume `gh` is preconfigured in this environment.
2. Inspect repository code directly in the provided working directory.
3. Determine:
   - root cause,
   - exact crash location,
   - crash conditions,
   - likely fix.
4. Produce output in Markdown with sections:
   - Summary
   - Root cause
   - Conditions
   - Proposed fix
   - Unified diff
   - Risk/Regression notes
5. The `Unified diff` section must contain a valid patch fenced block using ```diff.

Important:
- Be explicit about assumptions when evidence is incomplete.
- Keep patch minimal and focused.
- Include evidence attribution: cite which issue comments, PRs, commits, files, and commands support each conclusion.
