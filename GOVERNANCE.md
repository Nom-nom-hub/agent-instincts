# Governance

## Purpose

This document defines how the Agent Instincts standard is governed, maintained, and evolved. It applies to all files in this repository.

## Maintainer Responsibilities

Maintainers are responsible for:

- Preserving the YAML-only nature of the standard.
- Ensuring schema alignment across all instinct files.
- Reviewing contributions against the adoption kit, conformance fixtures, and safety rules.
- Updating documentation when behavior or schema changes.
- Rejecting contributions that add implementation code, runtime assumptions, or package files.
- Keeping core instincts stable and backward compatible where possible.
- Managing breaking changes through version bumps and deprecation policies.

## Standard Change Process

1. **Proposal**: A contributor opens an issue describing the proposed change, its rationale, and its impact.
1. **Discussion**: Maintainers and contributors discuss scope, breaking changes, and alternatives.
1. **Draft**: The contributor submits a pull request with updated files.
1. **Review**: Maintainers review for schema alignment, naming consistency, safety implications, and documentation completeness.
1. **Validation**: All YAML files must parse. Schema changes must be documented. Conformance fixtures must be updated if behavior changes.
1. **Merge**: Maintainers merge when the change is aligned with the standard's goals and constraints.

## Core Instinct Changes

Core instincts in `.instincts/` are reference implementations. They:

- MUST remain schema-aligned.
- MUST not be weakened without explicit override documentation.
- MUST not have required fields removed.
- SHOULD maintain backward compatibility.
- MUST have matching registry entries.
- MUST have examples updated when behavior changes.

Changes to core instincts require:

- A clear rationale in the pull request.
- Updated conformance fixtures if behavior changes.
- Updated docs if the change introduces new concepts.
- A version bump if the change is breaking.

## Schema Changes

The schema in `schemas/instinct.schema.yaml` defines the official file format. Schema changes:

- MUST be documented in `docs/validation.md` and `SPEC.md`.
- MUST preserve backward compatibility when possible.
- MUST include migration guidance for breaking changes.
- MUST update `standard.yaml` metadata if the spec version changes.
- MUST update conformance fixtures if required fields change.

Schema changes are considered major changes under the versioning policy.

## Registry Changes

Registry entries in `registry/catalog.yaml`:

- MUST use fully qualified IDs.
- MUST point to existing files.
- MUST include `path`, `category`, `stability`, and `description`.
- MUST set `stability: experimental` for new entries.
- SHOULD update `updated_at` when changed.

## Conformance Fixture Changes

Conformance fixtures in `conformance/` define expected behavior. Changes to fixtures:

- MUST include a rationale explaining why the expected behavior changed.
- MUST not weaken safety expectations without explicit governance approval.
- MUST be validated for YAML syntax.
- SHOULD be reviewed as carefully as schema changes because they define runtime compatibility expectations.

## Breaking Changes

Breaking changes include:

- Removing or renaming required schema fields.
- Changing allowed event names.
- Changing the `id` format.
- Changing namespacing rules.
- Removing or renaming core instincts without aliases.
- Weakening safety instincts by default.

Breaking changes MUST:

- Trigger a major version bump.
- Include deprecation notices in `docs/deprecation.md`.
- Include migration guidance.
- Be announced in `CHANGELOG.md`.
- Be reviewed by at least one maintainer before merge.

## Decision Rules

When contributors disagree on a change:

1. Safety instincts outrank productivity instincts.
2. Proof instincts outrank marketing instincts.
3. User intent can redirect but cannot bypass safety.
4. Higher maintainer consensus wins.
5. If consensus is unclear, the change defaults to conservative behavior.
6. If still unclear, the change is deferred until more evidence or discussion is available.

## Versioning Authority

Maintainers own version bumps. Contributors MAY propose version bumps in their pull requests, but maintainers make the final decision based on the versioning policy in `docs/versioning.md`.
