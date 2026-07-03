# Deprecation Policy

This document defines how items in the Agent Instincts standard are deprecated and removed.

## When to Deprecate

Deprecate items when:

- A better replacement exists.
- The item is unsafe or encourages bad behavior.
- The item is superseded by a newer standard feature.
- Maintenance burden outweighs benefit.

Deprecate conservatively. Do not deprecate without a replacement or migration path.

## How to Mark Deprecated Items

1. Set `status: deprecated` in the instinct file.
1. Add a `deprecated` notice at the top of the file with the version and date.
1. Document the replacement in `docs/deprecation.md`.
1. Update the registry `stability` to `deprecated`.
1. Update profiles to stop referencing the deprecated item.
1. Announce the deprecation in `CHANGELOG.md`.

Example:

```yaml
# Deprecated in 0.2.0. Use core/proof-first instead.
namespace: core
name: old-proof
id: core/old-proof
type: agent_instinct
version: "0.1.0"
status: deprecated
```

## Deprecated Instincts

Deprecated instincts:

- MUST remain parseable and schema-aligned.
- MUST remain documented in `docs/deprecation.md`.
- MUST have a replacement instinct or migration guide.
- SHOULD NOT be added to new profiles.
- MAY be removed in a future major version.

## Deprecated Events

If an allowed event must be deprecated:

- Mark it as deprecated in `docs/deprecation.md`.
- Update all instinct files that reference it.
- Update the schema if the event list is validated.
- Provide a replacement event if possible.
- Announce the deprecation in `CHANGELOG.md`.

## Deprecated Fields

If a schema field must be deprecated:

- Keep the field in the schema but mark it deprecated.
- Document the replacement field.
- Update all files that use the deprecated field.
- Announce the deprecation in `CHANGELOG.md`.
- Remove the field only in a major version after sufficient warning.

## Migration Guidance

Every deprecation MUST include:

- What is deprecated.
- Why it is deprecated.
- What to use instead.
- Steps to migrate.

Example:

```md
## Migration from core/old-proof to core/proof-first

1. Replace `core/old-proof` with `core/proof-first` in profiles.
1. Update overrides to target `core/proof-first`.
1. Verify that trigger conditions still match your use case.
1. Remove `core/old-proof` files after validation.
```

## Removal Timing

Deprecated items SHOULD remain available for at least one minor version before removal. Removal MUST happen in a major version with clear release notes.
