# Validator Guidance

This document defines what a future validator should check when evaluating Agent Instincts files.

This repository provides validator guidance and fixtures. It does not provide a validator implementation.

## YAML Syntax Checks

A validator MUST first ensure every file parses as valid YAML.

Checks:
- File extension is `.yaml` or `.yml`.
- YAML parser loads the file without error.
- File contains valid UTF-8.

Severity:
- Parse failure = `error`

## Schema Structure Checks

A validator MUST check that instinct files conform to `schemas/instinct.schema.yaml`.

Checks:
- Required fields are present.
- Field types match the schema.
- Enumerated values use allowed values only.
- String patterns match (`namespace`, `name`, `id`, `extends`).
- Array fields with `minItems` contain at least the required number of items.
- Object fields with `required` contain all required sub-fields.

Severity:
- Missing required field = `error`
- Wrong type = `error`
- Unknown field not in schema = `warning`
- Disallowed enum value = `error`
- Pattern mismatch = `error`
- Array shorter than `minItems` = `error`

## ID Consistency Checks

A validator SHOULD check ID consistency across the standard.

Checks:
- `id` equals `namespace/name`.
- `namespace` matches the `namespace` field.
- No duplicate IDs exist across `.instincts/`, `examples/`, and `adoption/`.
- `extends` entries reference existing fully qualified IDs.

Severity:
- `id` does not match `namespace/name` = `error`
- Duplicate ID = `error`
- `extends` references missing ID = `error`

## Registry Consistency Checks

A validator SHOULD check `registry/catalog.yaml` consistency.

Checks:
- Every registry entry points to an existing file.
- Every registry entry uses a fully qualified `id`.
- Every registry entry contains `path`, `category`, `stability`, and `description`.
- Registry `path` resolves relative to the `registry/` directory.
- No duplicate registry IDs.

Severity:
- Missing path = `error`
- Missing required registry field = `error`
- Duplicate registry ID = `error`
- Missing description = `warning`

## Profile Consistency Checks

A validator SHOULD check profile consistency.

Checks:
- Every `active_instincts` entry references a fully qualified ID that exists in the registry.
- Every `strictness.overrides` entry targets an existing fully qualified ID.
- Profile `name` follows naming rules.
- Profile `version` is present and non-empty.

Severity:
- Unknown active instinct ID = `error`
- Unknown override target = `error`
- Missing profile version = `warning`

## Override Safety Checks

A validator SHOULD check override files for safety.

Checks:
- `override.target` references an existing fully qualified ID.
- `override.reason` is present and non-empty.
- `changes` are additive unless `weakening_allowed: true`.
- If `weakening_allowed: true`, `weakening_reason` is present and non-empty.
- `forbidden_changes` list does not include items that are actually present in `changes`.

Severity:
- Missing target = `error`
- Missing reason = `error`
- Weakening without `weakening_allowed` = `error`
- Missing `weakening_reason` when weakening = `error`

## Extension Safety Checks

A validator SHOULD check extension files for safety.

Checks:
- Custom instincts use a namespace other than `core`.
- `id` follows `namespace/name` format.
- `extends` references existing instincts.
- Child rules do not contradict parent rules where detectable.

Severity:
- Custom instinct uses `core` namespace = `error`
- `extends` references missing parent = `error`

## Conformance Fixture Checks

A validator SHOULD check conformance fixtures.

Checks:
- Every case file is listed in `conformance/index.yaml`.
- Every path in `conformance/index.yaml` points to an existing file.
- Each case contains `id`, `title`, `spec_version`, `conformance_level`, `input`, `expected`, and `rationale`.
- `expected.fired_instincts` uses fully qualified IDs where applicable.
- `expected.blocked_actions`, `required_next_actions`, `allowed_actions`, and `forbidden_outputs` are arrays of strings.

Severity:
- Missing required fixture field = `error`
- Case not listed in index = `warning`
- Path does not exist = `error`
- `fired_instincts` uses invalid ID format = `error`

## Validation Result Format

A validator SHOULD return results in this shape:

```yaml
validation_result:
  status: pass
  errors: []
  warnings: []
  info: []
  checked_files:
    - .instincts/proof-first.instinct.yaml
    - registry/catalog.yaml
```

Status values:
- `pass`: No errors.
- `warn`: Warnings present, no errors.
- `fail`: One or more errors present.

Severity definitions:
- `error`: Must fail validation.
- `warning`: Should pass but report concern.
- `info`: Informational note.

Examples:

```yaml
validation_result:
  status: fail
  errors:
    - file: .instincts/broken.instinct.yaml
      message: Missing required field: watched_events
      severity: error
  warnings:
    - file: .instincts/old.instinct.yaml
      message: status is deprecated
      severity: warning
  info: []
  checked_files:
    - .instincts/broken.instinct.yaml
    - .instincts/old.instinct.yaml
```
