# Agent Instincts Standard

This repository adopts Agent Instincts as a YAML-based standard for governing agent behavior.

Tools let agents act.
Skills let agents perform.
Instincts let agents judge.

Agent Instincts are behavior reflexes that sit above Skills. They teach agents when to stop, when to verify, when to escalate, and when to avoid predictable failures.

This repository does **not** implement Agent Instincts at runtime yet. It declares the standard so any agent, runtime, or framework can follow it consistently.

## Core Positioning

- **Tools** let agents act.
- **Skills** let agents perform.
- **Instincts** let agents judge.

An agent working in this repository MUST respect the active instincts before editing files, releasing code, claiming success, or making risky changes.

## Active Profile

This repository uses the `strict` profile by default.

See `profiles/strict.profile.yaml` for the active instinct list and strictness settings.

## Required Behavior

- Verify before claiming success.
- Review risky repo changes before executing them.
- Preserve user intent over generic output.
- Avoid slop: filler, boilerplate, fake polish, and vague language.
- Escalate to the maintainer when blocked by an instinct.

## For Agents

Read `AGENTS.md` first. It contains the full operating rules, reading order, and definition of done for this repository.

## For Maintainers

Read `docs/instincts.md` and `docs/validation.md` for guidance on authoring, modifying, and validating instincts.

## Standard Metadata

See `standard.yaml` for standard name, version, status, and conformance levels.
