# Conformance Levels

This document defines graduated conformance levels for Agent Instincts implementations. Each level builds on the previous one.

## Level 0: YAML Syntax Valid

The file parses as YAML.

A file at this level:
- Has valid YAML syntax.
- Does not guarantee schema correctness.
- Does not guarantee the file is a valid instinct.

Parsing YAML is not the same as validating the standard.

## Level 1: Schema Aligned

The file follows `schemas/instinct.schema.yaml`.

A file at this level:
- Is YAML syntax valid.
- Contains all required fields.
- Uses allowed values for enumerated fields.
- Uses `type: agent_instinct`.
- Uses valid `namespace`, `name`, and `id`.
- Uses only allowed `watched_events`.
- Uses allowed `priority`, `status`, and risk levels.

## Level 2: Registry Aware

The instinct appears in `registry/catalog.yaml`.

A file at this level:
- Is schema aligned.
- Has a registry entry with correct `id`, `path`, `category`, `stability`, and `description`.
- Has a path that points to an existing file.

## Level 3: Profile Aware

The instinct can be activated through a profile.

A file at this level:
- Is registry aware.
- Is referenced by at least one profile in `profiles/*.profile.yaml`.
- Has a stability that is compatible with the profile's strictness settings.

## Level 4: Runtime Compatible

A future runtime can evaluate the instinct against events and match the conformance fixtures.

A file at this level:
- Is profile aware.
- Declares `compatibility` metadata.
- Declares `risk_model` with sensible defaults.
- Has `output_contract.required_sections` that a runtime can enforce.
- Has `examples` and `anti_examples` that demonstrate expected behavior.
- Evaluates events and produces results consistent with `conformance/index.yaml`.

The canonical conformance fixtures live in `conformance/`. Implementations SHOULD verify behavior against these fixtures before claiming runtime compatibility.

## Current Repository Status

This repository defines the standard up to Level 1 and documents Levels 2 through 4. It also provides normative conformance fixtures for behavioral validation.

It does **not** provide a runtime, validator, or CLI. Implementations MUST perform their own validation against each level they claim to support.

See `docs/validator-guidance.md` for validator expectations and `examples/invalid/` for documented invalid examples.
