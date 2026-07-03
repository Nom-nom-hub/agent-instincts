# Adoption Kit

This directory contains everything a project needs to adopt Agent Instincts as a repository standard without implementing a runtime.

## What Is This?

The adoption kit is a copy-paste-ready package that makes a repository agent-readable. It tells agents what behavior is expected before they edit files, release code, claim success, or make risky changes.

**Adopting Agent Instincts means a repository declares behavior expectations for agents using YAML and Markdown.**

It does not require a runtime, CLI, or package. It does not automatically enforce anything. It is a specification layer that agents and humans can read, follow, and refine.

## Who Is This For?

- Open source maintainers who want agents to respect project rules.
- Private company repos that need consistent agent behavior.
- Agent-heavy projects where agents make frequent changes.
- Framework authors who want to integrate Agent Instincts concepts.
- Any repository that wants safer, more predictable agent output.

## What Files Should I Copy First?

Start minimal. Copy these files:

1. `adoption/minimal-template/AGENTS.md`
1. `adoption/minimal-template/standard.yaml`
1. `adoption/minimal-template/.instincts/proof-first.instinct.yaml`
1. `adoption/minimal-template/.instincts/repo-safety.instinct.yaml`
1. `adoption/minimal-template/profiles/strict.profile.yaml`

That is enough to tell agents: verify before claiming success, and review risky repo changes.

## What Is the Minimal Setup?

Minimal setup means:

- Two instincts: `proof-first` and `repo-safety`.
- One profile: `strict`.
- One agent guide: `AGENTS.md`.
- One standard metadata file: `standard.yaml`.

Minimal setup blocks the most common failure modes:
- Agents claiming success without proof.
- Agents making destructive repo changes without review.

## What Is the Full Setup?

Full setup means copying the entire standard package:

- `AGENTS.md`
- `SPEC.md`
- `schemas/`
- `standard.yaml`
- `.instincts/`
- `profiles/`
- `docs/`
- `examples/`
- `registry/`
- `conformance/`

Use full setup when the repository has multiple contributors, public exposure, or agent-heavy workflows.

## What Does Adoption Mean Without Runtime Support?

Adoption means:

- The repository documents expected agent behavior.
- Agents reading the repo understand the rules.
- Humans have a checklist for reviewing agent work.
- The repo is ready for future runtime or plugin integration.

It does **not** mean:

- Automatic enforcement.
- Runtime validation.
- CLI blocking.
- Package installation.

Adoption is a **declaration of standards**, not an enforcement mechanism.

## How Should Agents Behave After Adoption?

Agents working in an adopted repository should:

1. Read `AGENTS.md` first.
1. Read the active profile.
1. Identify which instincts apply to the current task.
1. Check whether proof is required before claiming success.
1. Check whether the action is risky and requires review.
1. Follow `repo-safety` before any structural change.
1. Follow `proof-first` before any release, benchmark, or marketing claim.
1. Report honestly when validation fails.
1. Avoid fuzzy, generic, or marketing-style language.
1. Stop and ask the maintainer when intent is unclear.

## Next Steps

- Read `quickstart.md` for step-by-step setup.
- Read `repo-integration-guide.md` for context-specific advice.
- Read `maintainer-checklist.md` for human review flows.
- Read `agent-checklist.md` for agent behavior expectations.
- Read `implementation-guide.md` if you plan to build runtime support later.
