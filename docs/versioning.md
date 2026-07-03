# Versioning

Agent Instincts uses semantic versioning for the standard and for individual instinct definitions.

## Version Format

```
MAJOR.MINOR.PATCH
```

## Standard Version

The standard version is declared in `standard.yaml`. It changes when the schema, allowed events, conformance levels, or core behavior changes in a breaking way.

## Instinct Version

Each instinct file declares its own `version`. This allows individual instincts to evolve without changing the standard version.

## Patch Changes

Patch changes include:

- Documentation corrections.
- Typo fixes.
- Non-breaking example updates.
- Clarifications in docs that do not change behavior.

Patch changes SHOULD NOT require a version bump unless the standard version is pinned.

## Minor Changes

Minor changes include:

- New optional fields in the schema.
- New examples.
- New profiles.
- New registry entries.
- New conformance fixtures.
- Additive extension model improvements.

Minor changes MAY be backward compatible. They SHOULD be documented in `CHANGELOG.md`.

## Major Changes

Major changes include:

- Required field changes.
- Incompatible schema changes.
- Event taxonomy changes.
- Breaking behavior changes.
- Removal of core instincts or fields.
- Weakening safety instincts by default.

Major changes MUST trigger a standard version bump. They MUST include deprecation notices and migration guidance. They MUST be announced in `CHANGELOG.md`.

## Version Bump Authority

Maintainers decide version bumps. Contributors MAY propose bumps, but maintainers make the final call based on the impact of the change.
