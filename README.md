# Agent Instincts

Tools let agents act.
Skills let agents perform.
Instincts let agents judge.

**Agent Instincts** is a YAML-based standard/specification for behavior reflexes that sit above agent Skills.

A Skill teaches an agent **how to do a task**.  
An Instinct teaches an agent **when to stop, when to verify, when to escalate, and when to avoid predictable failures**.

This repository defines the standard so future agents, CLIs, runtimes, MCP servers, IDE plugins, and agent frameworks can implement it consistently later.

> **Note:** Agent Instincts is a specification layer, not a runtime implementation. There is no executable code in this repository.

## What Are Agent Instincts?

Agent Instincts are the next primitive after Skills.

| Primitive | Teaches | Defined in |
|-----------|---------|------------|
| Tool | Action | Function or API |
| Skill | Performance | Markdown or YAML |
| Instinct | Judgment | YAML |

Instincts are guardrails that activate at lifecycle events, evaluate context, and intervene when the agent is about to make a predictable mistake.

## Why YAML?

YAML is:
- Portable across languages and runtimes.
- Readable by humans and agents.
- Easy to review in pull requests.
- Safe to store in version control.
- Implementation-neutral.

Agent Instincts intentionally avoids code, packages, and runtimes so the standard can be adopted by any agent framework.

## Repository Structure

```
.instincts/           Core instinct definitions (reference implementations)
schemas/              JSON Schema for instinct files
docs/                 Explanatory guides, specifications, and the GitHub Pages site
adoption/             Adoption kit and minimal templates
conformance/          Conformance fixtures and behavior vectors
examples/             Simulation examples showing instinct firing
profiles/             Environment-specific strictness profiles
registry/             Public catalog of available instincts
AGENTS.md             Agent operating guide
SPEC.md               Formal normative specification
standard.yaml         Standard metadata
```

## How to Read This Repo

1. Start with `README.md` (this file).
1. Read `SPEC.md` for the formal specification.
1. Read `docs/instincts.md` for an explanatory guide.
1. Review `schemas/instinct.schema.yaml` for the file format.
1. Browse `.instincts/*.instinct.yaml` for reference instincts.
1. Explore `docs/extensions.md`, `docs/overrides.md`, and `docs/conflict-resolution.md` for advanced topics.
1. Check `profiles/*.profile.yaml` and `registry/catalog.yaml` for configuration.
1. Study `examples/instincts/*.yaml` for simulation scenarios.

## How to Author an Instinct

1. Create `.instincts/<name>.instinct.yaml`.
1. Use a `namespace` and fully qualified `id: namespace/name`.
1. Set `type: agent_instinct`.
1. Follow `schemas/instinct.schema.yaml`.
1. Define trigger conditions, watched events, intervention rules, and an output contract.
1. Add examples and anti-examples.
1. Add a registry entry if the instinct is public.
1. Update docs if the instinct introduces a new concept.

**Built-in instincts use `namespace: core`.**  
**Custom instincts must use a different namespace.**

For the full checklist, see `AGENTS.md`.

## What Is Implemented Now

- Five core instincts: `proof-first`, `anti-slop`, `repo-safety`, `product-taste`, `user-intent`.
- A JSON Schema defining the official instinct file format.
- Namespacing, extension, override, profile, registry, and conflict-resolution models.
- Simulation examples.
- Formal specification (`SPEC.md`) and standard metadata (`standard.yaml`).
- Agent operating guide (`AGENTS.md`).

## What Is Intentionally Not Implemented

- No runtime or engine.
- No CLI.
- No packages, npm, PyPI, or crate distribution.
- No runtime validation tools.
- No backend or registry service.

This repository is a **specification layer**. Other projects may build runtimes, CLIs, plugins, and validators on top of it.

## Positioning

```
Tools let agents act.
Skills let agents perform.
Instincts let agents judge.
```

## Project Maturity

Agent Instincts is currently a **draft** YAML standard.

It is ready for documentation-based adoption and experimentation. It does not yet provide runtime enforcement.

## Website

The static website lives in `docs/`.

For GitHub Pages, deploy `docs/` using the Pages GitHub Actions workflow. GitHub Pages branch publishing supports `/` or `/docs`; this repository keeps `docs/` for both specification documentation and the public website.

## Governance and Policies

- `GOVERNANCE.md` - How the standard is governed.
- `CONTRIBUTING.md` - Contribution guidelines.
- `SECURITY.md` - Safety policy for the standard itself.
- `ROADMAP.md` - Future direction.
- `RELEASE.md` - Release process.
- `docs/versioning.md` - Versioning policy.
- `docs/stability.md` - Stability levels.
- `docs/naming.md` - Naming rules.
- `docs/deprecation.md` - Deprecation policy.
- `docs/compatibility.md` - Compatibility expectations.

## Adoption Kit

Looking to adopt Agent Instincts in your own repository? See the adoption kit:

- `adoption/README.md` - Overview of the adoption kit.
- `adoption/quickstart.md` - Fast copy-paste setup guide.
- `adoption/minimal-template/` - Minimal copyable template.
- `adoption/repo-integration-guide.md` - Context-specific integration advice.
- `adoption/maintainer-checklist.md` - Human review checklist.
- `adoption/agent-checklist.md` - Agent behavior checklist.
- `adoption/badges.md` - Badge examples.
- `adoption/implementation-guide.md` - Implementation-neutral runtime guidance.

## Get Agent Instincts on Agensi

Agent Instincts is available as an installable skill on Agensi (Claude Code, Cursor, Copilot, and 20+ other agents): https://www.agensi.io/creators/teck

The spec stays public here — standards win by adoption. The Agensi pack is the working version: all five instincts operationalized with triggers, intervention rules, escalation rules, output contracts, and three strictness profiles, maintained by the author.
