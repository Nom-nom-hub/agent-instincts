# Validation

## Overview

Validation of Agent Instincts files happens at multiple levels. Each level is independent.

**Parsing YAML is not the same as validating the standard.**

## YAML Syntax Validation

This proves the file is valid YAML. It does **not** prove conformance to the schema.

Any YAML parser can perform this check.

## Schema Conformance Validation

This proves the file matches `schemas/instinct.schema.yaml`.

This requires a JSON Schema validator such as:
- `ajv` (JavaScript)
- `jsonschema` (Python)
- `goyo` (Go)
- `schemastore` tooling

This repository does not include a schema validator. Implementers MUST use a third-party JSON Schema tool to perform this check.

## Registry Validation

This proves:
- Every public instinct has an entry in `registry/catalog.yaml`.
- Every registry entry points to an existing file.
- Every registry entry uses a fully qualified ID.
- Every registry entry has `path`, `category`, `stability`, and `description`.

This can be checked manually or with a custom script.

## Profile Validation

This proves:
- Every `active_instincts` entry in a profile references an existing catalog entry.
- Every `strictness.overrides` entry targets an existing instinct.
- Profile `behavior` flags are recognized by the runtime.

This is implementation-specific.

## Override Validation

This proves:
- Every `override.target` references an existing instinct.
- `changes` are additive unless `weakening_allowed: true` is set.
- `weakening_allowed` includes `weakening_reason`.
- No `forbidden_changes` were violated.

This is implementation-specific.

## Extension Validation

This proves:
- Custom instincts use a namespace other than `core`.
- `id` follows `namespace/name`.
- `extends` references existing instincts.
- Child rules do not contradict parent rules.

This is implementation-specific.

## Behavioral Conformance Validation

This proves the implementation evaluates events and produces results consistent with `conformance/index.yaml`.

This is the highest level of validation. It requires a runtime or evaluation engine.

- `YAML syntax validation` proves parseability.
- `Schema validation` proves structure.
- `Registry/profile validation` proves metadata consistency.
- `Behavioral conformance` proves event handling matches expected instinct behavior.

See `docs/validator-guidance.md` for detailed validator expectations, severity definitions, and result formats.

See `examples/invalid/` for documented invalid examples showing common validation failures.

## Manual Validation Checklist

Use this checklist when automated tooling is unavailable.

- [ ] File extension is `.instinct.yaml`.
- [ ] YAML parses successfully.
- [ ] Required fields are present.
- [ ] `type` equals `agent_instinct`.
- [ ] `id` follows `namespace/name`.
- [ ] `namespace` is not `core` for custom instincts.
- [ ] `watched_events` only uses allowed events.
- [ ] `priority` uses allowed values.
- [ ] `status` uses allowed values.
- [ ] `output_contract.required_sections` is present.
- [ ] Examples and anti-examples are present or intentionally omitted.
- [ ] Registry entry exists if the instinct is public.
- [ ] Profile entry exists if the instinct is active by default.
- [ ] `extends` references existing instincts if present.
- [ ] Override targets an existing instinct if present.
- [ ] Documentation is updated for schema or behavior changes.
- [ ] Conformance fixtures in `conformance/` are updated if behavior changes.

## Important Distinction

- YAML syntax validation proves only parseability.
- Schema conformance validation proves structure against `schemas/instinct.schema.yaml`.
- Registry and profile validation prove metadata consistency.
- Behavioral conformance proves event handling matches expected instinct behavior.

Agents MUST NOT claim schema validation passed unless validation was actually performed against the schema. Agents MUST NOT claim runtime compatibility unless conformance fixture behavior is implemented and checked by an actual runtime.
