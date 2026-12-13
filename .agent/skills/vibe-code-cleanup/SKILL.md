---
name: vibe-code-cleanup
description: Audit and clean up an AI-generated (vibe-coded) codebase: remove dead code, duplication and clutter, fix structure and obvious bugs, without changing behavior.
author: Priyanshu Rawat
---

# Vibe Code Cleanup

Use this when an application was built quickly through prompting and has accumulated mess: duplicated logic, dead files, inconsistent patterns, leftover debug code, over-engineered or half-finished pieces. The goal is a smaller, clearer, safer codebase that behaves exactly the same.

## Ground rules

- **Preserve behavior.** No new features, no redesigns, no "while I'm here" rewrites. If something looks like a bug, note it and fix it only if the fix is obvious and small; otherwise list it in the report.
- **Prove before deleting.** Remove code only after confirming it is unused (grep for references, check imports, routes, config, reflection or dynamic usage, tests).
- **Small, reversible steps.** One category of cleanup per step. Keep diffs reviewable. If git is available, make one commit per category.
- **Follow the project's own conventions.** Read AGENTS.md, README and lint/format config first. Match existing style rather than imposing a new one.
- **Don't add abstractions.** Prefer deleting and simplifying over introducing new layers, helpers or libraries.
- **Ask before anything risky**: deleting data/migrations, changing public APIs or contracts, upgrading major dependency versions, restructuring folders at large scale.

## Workflow

### 1. Orient and baseline
1. Read project docs and manifests (package.json, *.csproj, etc.). Identify stack, entry points, and how to build, test, lint and run.
2. Check `git status` and make sure the working tree is clean or the user's changes are understood.
3. Run build, tests and linter to record the baseline. If there are no tests, say so and be extra conservative.

### 2. Audit (read-only)
Sweep for these, noting file paths and evidence:

- **Dead code**: unused files, exports, functions, components, routes, CSS classes, assets, env vars, feature flags.
- **Leftovers**: commented-out blocks, console.log/debug prints, stray TODO/FIXME, placeholder text, mock data, temp/copy/-v2/-final/old files.
- **Duplication**: near-identical components, helpers, types or API calls written several times.
- **Dependencies**: unused or duplicate packages, packages doing the same job, deprecated ones.
- **Structure**: huge files/functions doing too much, circular imports, misplaced files, inconsistent naming and folder conventions.
- **Typing and safety**: `any` overuse, ignored errors, empty catch blocks, missing null checks, unvalidated input.
- **Config and secrets**: hardcoded keys, URLs, ports, credentials; committed .env files; missing .gitignore entries.
- **Over-engineering**: unnecessary wrappers, speculative generality, state management bigger than the app needs.
- **Docs drift**: README or AGENTS.md instructions that no longer match reality.

### 3. Plan
Produce a short prioritized list, grouped as:
1. **Safe**: deletions of proven-dead code, removing debug output, unused deps.
2. **Moderate**: dedupe, splitting large files, renaming for consistency, tightening types.
3. **Needs a decision**: anything touching behavior, public interfaces, data, or large moves.

Share the plan. Proceed with "Safe" items without waiting; confirm "Moderate" if the scope is big; always ask on "Needs a decision".

### 4. Execute
For each item:
1. Make the change.
2. Rebuild, run tests and lint; run the app or a smoke check if relevant.
3. If anything regresses, revert that step and note it rather than pushing forward.
4. Commit (or checkpoint) with a message describing the single category done.

### 5. Report
End with a concise summary:
- What was removed or changed (files deleted, lines removed, deps dropped).
- Baseline vs. final build/test/lint status.
- Issues found but **not** fixed (bugs, security concerns, risky refactors), with file paths.
- Suggested next steps, at most three.

## Anti-patterns to avoid
- Mass-reformatting the whole repo, which buries real changes in noise.
- Renaming things everywhere without being asked.
- Replacing working code with a "cleaner" version that behaves subtly differently.
- Deleting something because it looks unused without searching for dynamic or string-based references.
- Declaring victory without running the build and tests.