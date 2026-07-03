# Compatibility

This document defines compatibility expectations for Agent Instincts implementations, adapters, and adopters.

## Backward Compatibility

- Standard versions SHOULD maintain backward compatibility within a major version.
- Minor version additions SHOULD be backward compatible.
- Patch versions MUST be backward compatible.
- Breaking changes MUST trigger a major version bump.

## Forward Compatibility

- Implementations SHOULD NOT assume the latest standard behavior.
- Implementations SHOULD pin a standard version.
- Implementations SHOULD handle unknown fields gracefully.
- Implementations SHOULD ignore unknown `watched_events` rather than fail.
- Implementations SHOULD ignore unknown optional fields rather than fail.

## Schema Compatibility

- Schema changes within a minor version SHOULD add optional fields.
- Schema changes that remove or rename required fields MUST be major version changes.
- Implementations SHOULD validate against the schema version declared in `standard.yaml` or `compatibility.instinct_spec_version`.

## Profile Compatibility

- Profiles reference instincts by fully qualified ID.
- If an instinct is removed or renamed, profiles that reference it become invalid.
- Implementations SHOULD report invalid profile references rather than silently ignore them.
- Profiles SHOULD NOT reference `deprecated` instincts for new configurations.

## Registry Compatibility

- Registry entries use fully qualified IDs.
- If an instinct ID changes, the registry entry MUST be updated.
- Implementations SHOULD verify that registry paths point to existing files.
- Implementations MAY skip missing registry entries with a warning.

## Runtime Compatibility

A project MAY claim runtime compatibility only if it satisfies Level 4 conformance:

- Reads `.instincts/*.instinct.yaml`.
- Evaluates watched events.
- Resolves conflicts.
- Respects blocking behavior.
- Preserves safety priority.
- Matches the conformance fixture expectations.

## Compatibility Claims

A project may claim:

- **Documentation adoption**: Copying `AGENTS.md`, `standard.yaml`, and selected instincts without runtime support.
- **Schema alignment**: Validating files against `schemas/instinct.schema.yaml`.
- **Profile awareness**: Activating instincts through `profiles/*.profile.yaml`.
- **Runtime compatibility**: Implementing event evaluation, conflict resolution, and conformance fixture matching.

Claims MUST match the actual conformance level. A documentation-only adopter MUST NOT claim runtime compatibility.
