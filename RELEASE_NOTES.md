# Agent Instincts v0.1.0 Release Notes

## Status

Draft YAML standard.

## What is included

- Core Agent Instincts concept and positioning.
- Five core instincts: `proof-first`, `anti-slop`, `repo-safety`, `product-taste`, `user-intent`.
- JSON Schema for instinct files in `schemas/instinct.schema.yaml`.
- Namespacing and fully qualified IDs (`namespace/name`).
- Compatibility metadata block.
- Extension model for custom namespaces.
- Override model for tightening instincts without forking.
- Profile support: `strict`, `solo-founder`, `enterprise`.
- Registry catalog in `registry/catalog.yaml`.
- Conflict resolution rules.
- 10 conformance fixtures in `conformance/`.
- Adoption kit with minimal template, quickstart, and integration guides.
- Formal specification (`SPEC.md`).
- Agent operating guide (`AGENTS.md`).
- Governance, contribution, security, roadmap, release, versioning, stability, naming, deprecation, and compatibility documentation.

## What is not included

- Runtime enforcement.
- CLI tooling.
- Package distribution.
- JSON Schema validator integration.
- Automated conformance checking.
- Language-specific SDKs.

## Conformance status

This release defines five conformance levels:

- Level 0: YAML Syntax Valid
- Level 1: Schema Aligned
- Level 2: Registry Aware
- Level 3: Profile Aware
- Level 4: Runtime Compatible

This repository provides documentation and fixtures for Levels 0 through 4, but does not implement Level 4.

## Adoption status

Agent Instincts is ready for documentation-based adoption. Projects may copy `AGENTS.md`, `standard.yaml`, and selected instincts into their repositories without runtime support.

## Known limitations

- Schema conformance requires an external JSON Schema validator. This repository does not provide one.
- Behavioral conformance requires a runtime to evaluate events. This repository does not provide a runtime.
- The allowed event list is fixed in this version. Additional events require schema updates.
- Override merge behavior is documented but not implemented.
- Extension inheritance is documented but not implemented.

## Recommended next steps for adopters

1. Copy the minimal template from `adoption/minimal-template/`.
1. Tell agents to read `AGENTS.md` before making changes.
1. Validate YAML syntax with any YAML parser.
1. Review conformance fixtures to understand expected behavior.
1. Add custom instincts using the extension model if needed.
1. Avoid claiming runtime compatibility unless a runtime is actually implemented and tested.
