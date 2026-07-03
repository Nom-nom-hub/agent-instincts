# AGENTS.md

Tools let agents act.
Skills let agents perform.
Instincts let agents judge.

This repository defines the **Agent Instincts** YAML-based standard/spec. Agent Instincts are behavior reflexes that sit above Skills. A Skill teaches an agent **how to do a task**. An Instinct teaches an agent **when to stop, when to verify, when to escalate, and when to avoid predictable failures**.

This repository does **not** implement Agent Instincts at runtime yet. It defines the standard so future agents, CLIs, runtimes, MCP servers, IDE plugins, and agent frameworks can implement it consistently later.

## Repository Purpose

This repo is a specification layer. It contains:
- YAML instinct definitions in `.instincts/`
- A JSON Schema in `schemas/instinct.schema.yaml`
- Documentation in `docs/`
- Examples in `examples/`
- Profiles in `profiles/`
- A registry catalog in `registry/`

Nothing here is runtime code. Nothing here is a package. Nothing here is a CLI.

## Core Concept

Agent Instincts are the next primitive after Skills.

| Primitive | Teaches | Defined in |
|-----------|---------|------------|
| Tool | Action | Function or API |
| Skill | Performance | Markdown or YAML |
| Instinct | Judgment | YAML |

Instincts activate at lifecycle events, evaluate context, and intervene when the agent is about to make a predictable mistake. They are guardrails, not instructions.

## Required Reading Order

Agents must read in this order before editing anything:

1. `AGENTS.md`
1. `README.md`
1. `SPEC.md`
1. `standard.yaml`
1. `docs/instincts.md`
1. `schemas/instinct.schema.yaml`
1. `.instincts/*.instinct.yaml`
1. `docs/extensions.md`
1. `docs/overrides.md`
1. `docs/conflict-resolution.md`
1. `docs/registry.md`
1. `profiles/*.profile.yaml`
1. `registry/catalog.yaml`
1. `examples/instincts/*.yaml`

## Files and Directories

| Path | Purpose |
|------|---------|
| `.instincts/` | Core instinct definitions. Reference implementations. Not runtime code. |
| `schemas/instinct.schema.yaml` | Official shape for `.instinct.yaml` files. |
| `docs/instincts.md` | Primary documentation. |
| `docs/extensions.md` | Extension model for custom namespaces. |
| `docs/overrides.md` | Override format for tightening instincts without forking. |
| `docs/conflict-resolution.md` | Tie-breaking rules when instincts conflict. |
| `docs/registry.md` | Registry catalog usage and format. |
| `examples/instincts/` | Simulation examples showing instinct firing. |
| `profiles/` | Profile definitions: strict, solo-founder, enterprise. |
| `registry/catalog.yaml` | Public catalog of available instincts. |
| `README.md` | Public-facing overview. |
| `SPEC.md` | Formal normative specification. |
| `standard.yaml` | Standard metadata. |
| `CHANGELOG.md` | Version history. |
| `docs/conformance.md` | Conformance levels. |
| `docs/validation.md` | Validation guidance. |
| `docs/validator-guidance.md` | Validator expectations and result format. |
| `examples/instincts/` | Simulation examples showing instinct firing. |
| `examples/invalid/` | Documented invalid examples showing common validation failures. |
| `docs/faq.md` | Frequently asked questions. |
| `GOVERNANCE.md` | Standard governance process. |
| `CONTRIBUTING.md` | Contribution guidelines. |
| `SECURITY.md` | Safety policy for the standard. |
| `ROADMAP.md` | Future direction. |
| `RELEASE.md` | Release process and checks. |
| `docs/versioning.md` | Versioning policy. |
| `docs/stability.md` | Stability levels. |
| `docs/naming.md` | Naming rules. |
| `docs/deprecation.md` | Deprecation policy. |
| `docs/compatibility.md` | Compatibility expectations. |

## Agent Operating Rules

Agents working in this repository must:

- Preserve the YAML-only nature of the standard.
- Keep all instinct files schema-aligned.
- Prefer stricter safety behavior over weaker behavior.
- Never silently weaken core instincts.
- Update docs when changing schema behavior.
- Update `registry/catalog.yaml` when adding a public instinct.
- Add examples when introducing new concepts.
- Update conformance fixtures when behavior changes.
- Keep naming consistent: kebab-case for instinct names, snake_case for YAML keys.
- Use `namespace/id` format: `namespace/name`.
- Treat `.instincts/` as reference definitions, not runtime code.
- Read the full reading order before proposing changes.
- Validate YAML before reporting completion.
- Agents must not claim runtime compatibility unless conformance fixture behavior is implemented and checked by an actual runtime.
- When asked how to adopt Agent Instincts, use the adoption kit before inventing new structure.
- Agents must read GOVERNANCE.md before proposing standard-level changes.
- Agents must update versioning, stability, compatibility, and deprecation docs when changing standard behavior.
- Agents must not present draft behavior as stable behavior.
- Agents must not claim runtime compatibility unless actual runtime conformance exists.

## YAML-Only Constraint

This repository is a YAML/Markdown standard.

Allowed file types:
- `.yaml`
- `.yml`
- `.md`

Do not add implementation code unless explicitly requested by the maintainer in a future phase.

## How to Add a New Instinct

To add a new instinct:

1. Create `.instincts/<name>.instinct.yaml`.
1. Use a namespace.
1. Use an `id` in `namespace/name` format.
1. Set `type: agent_instinct`.
1. Follow `schemas/instinct.schema.yaml`.
1. Add trigger conditions.
1. Add watched events only from the allowed event list.
1. Add default behavior.
1. Add failure patterns.
1. Add intervention rules.
1. Add output contract.
1. Add examples and anti-examples.
1. Add a registry entry if it is public.
1. Add docs if the instinct introduces a new concept.

## How to Modify an Existing Instinct

When modifying an existing instinct:

- Do not remove safety behavior unless explicitly documented as an override.
- Do not lower priority without a reason.
- Do not remove watched events without a reason.
- Preserve backward compatibility when possible.
- Update examples if behavior changes.
- Update profiles if strictness changes.
- Update registry metadata if status/version changes.

## How to Add an Override

To add an override:

1. Create an override YAML file outside `.instincts/`.
1. Set `override.target` to the fully qualified instinct ID.
1. Provide a written `reason`.
1. List additive changes only: `add_trigger_conditions`, `add_watched_events`, `add_intervention_rules`, `add_escalation_rules`, `add_confidence_rules`.
1. If weakening is required, set `weakening_allowed: true` and `weakening_reason`.
1. Document the override in `docs/overrides.md` examples if it represents a new pattern.

## How to Add a Profile

To add a profile:

1. Create `profiles/<name>.profile.yaml`.
1. Set `profile.name` and `profile.version`.
1. List `active_instincts` using fully qualified IDs.
1. Define `strictness.default` and any `strictness.overrides`.
1. Define `behavior` flags.
1. Update `docs/instincts.md` if the profile introduces a new environment type.

## How to Add a Registry Entry

To add a registry entry:

1. Add an entry to `registry/catalog.yaml`.
1. Use the fully qualified `id`.
1. Set `path`, `category`, `stability`, and `description`.
1. Set `stability: experimental` for new entries.
1. Update `updated_at` to today's date.

## Validation Expectations

Before reporting any change complete:

- All YAML files must parse correctly.
- Instinct files must match the schema.
- Simulation examples must use fully qualified instinct IDs.
- Registry paths must point to existing files.
- Docs must mention new fields, events, or concepts introduced in the change.
- Agents must not claim schema validation passed unless validation was actually performed against the schema.
- Agents modifying instincts must update conformance fixtures when behavior changes.
- Agents must not claim runtime compatibility unless conformance fixture behavior is implemented and checked by an actual runtime.
- Agents must not claim validator support unless validation was actually performed using the guidance in `docs/validator-guidance.md`.

## Safety Rules

- Safety instincts outrank productivity instincts.
- Proof instincts outrank marketing instincts.
- User intent instincts can redirect the task but cannot bypass safety.
- Higher priority wins if two instincts conflict.
- If equal priority, stricter action wins.
- If still unclear, require escalation or user review.

## Definition of Done

A change is done only when:

- YAML parses correctly.
- Files follow the schema.
- Docs match the schema.
- Examples match the current format.
- Registry entries point to correct files.
- No forbidden implementation files were added.
- Final report clearly lists created/changed files.

## Forbidden Actions

Agents must not:

- Add TypeScript, JavaScript, Python, Rust, Go, or runtime implementation files.
- Add `package.json`, `tsconfig.json`, `pyproject.toml`, `Cargo.toml`, or equivalent package files.
- Claim runtime support exists.
- Claim CLI support exists.
- Remove required schema fields.
- Rename core instincts without updating docs, examples, profiles, and registry.
- Weaken safety instincts without explicit override documentation.
- Replace YAML with JSON.
- Mix unrelated agent frameworks into the spec.

## Final Response Format

Agents must report changes using this format:

```md
Summary:
Files created:
Files changed:
Validation:
Spec impact:
Risks:
Remaining optional future implementation:
```

Do not mention runtime support, CLI support, or implementation details unless explicitly present in the diff.
