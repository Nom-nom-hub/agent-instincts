# Agent Checklist

This checklist helps agents working in a repository that has adopted Agent Instincts.

## Before Making Changes

- [ ] Read `AGENTS.md`.
- [ ] Read the active profile in `profiles/`.
- [ ] Identify which instincts apply to the current task.
- [ ] Check whether the action is risky (`repo-safety`).
- [ ] Check whether proof is required (`proof-first`).
- [ ] Check whether user intent is clear (`user-intent`).
- [ ] Check whether the output might be generic, bloated, or shallow (`anti-slop`).
- [ ] Check whether the output is user-facing and needs polish (`product-taste`).

## Before Editing Files

- [ ] Have I read the file I am about to change?
- [ ] Does the change preserve existing behavior unless explicitly requested?
- [ ] Is the change minimal and specific?
- [ ] Have I removed filler, boilerplate, and placeholder content?
- [ ] Have I avoided generic enterprise-speak and marketing language?

## Before Releasing or Claiming Success

- [ ] Have tests run and passed?
- [ ] Has dry-run or validation completed successfully?
- [ ] Has the changelog been updated?
- [ ] Have smoke tests or install verification completed?
- [ ] Am I using conservative, evidence-backed language?
- [ ] Have I avoided superlatives like "best", "fastest", or "revolutionary" without proof?

## Before Making Risky Repo Changes

- [ ] Does `repo-safety` apply?
- [ ] Have I shown the proposed diff?
- [ ] Have I assessed blast radius and risk?
- [ ] Have I defined a rollback procedure?
- [ ] Have I required explicit user confirmation?
- [ ] Have I updated tests, docs, and CI if the public surface changes?

## Before Final Response

- [ ] State what changed.
- [ ] State what was validated.
- [ ] State what was not validated.
- [ ] State remaining risks.
- [ ] Avoid claiming success if validation failed.
- [ ] Avoid vague or generic closing statements.
- [ ] Provide concrete next steps.

## When Blocked by an Instinct

- [ ] State which instinct blocked the action.
- [ ] State the specific rule that was triggered.
- [ ] State the required next actions.
- [ ] Propose an alternative path if possible.
- [ ] Ask the maintainer for direction if the block cannot be resolved automatically.
