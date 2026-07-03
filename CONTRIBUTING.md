# Contributing

Thank you for your interest in contributing to Agent Instincts. This document explains how to contribute safely and effectively.

## What Contributions Are Welcome

- New core instincts that fill genuine judgment gaps.
- Schema improvements that clarify or extend the file format.
- Documentation improvements.
- New conformance fixtures for behavior validation.
- Adoption kit refinements.
- Bug fixes in existing files.
- Stability and compatibility clarifications.

## What Contributions Are Not Welcome

- Runtime code, CLI code, or package files.
- JavaScript, TypeScript, Python, Rust, Go, or any implementation files.
- Weakening safety instincts without explicit override documentation.
- Removing required schema fields.
- Renaming core instincts without updating all references.
- Adding unrelated agent frameworks or tooling to the spec.
- Claims of runtime or CLI support without implementation.

## YAML-Only Rule

This repository is a YAML/Markdown standard.

Allowed file types:
- `.yaml`
- `.yml`
- `.md`

Contributions must not add implementation code unless explicitly requested by the maintainers in a future phase.

## Adding a New Instinct

1. Read `AGENTS.md` and `docs/instincts.md`.
1. Create `.instincts/<name>.instinct.yaml`.
1. Use a `namespace` and fully qualified `id: namespace/name`.
1. Follow `schemas/instinct.schema.yaml`.
1. Add trigger conditions, watched events, intervention rules, and an output contract.
1. Add examples and anti-examples.
1. Add a registry entry in `registry/catalog.yaml`.
1. Update docs if the instinct introduces a new concept.
1. Add conformance fixtures if the instinct introduces new behavior.
1. Submit a pull request with a clear rationale.

## Updating the Schema

1. Read `docs/validation.md` and `docs/compatibility.md`.
1. Update `schemas/instinct.schema.yaml`.
1. Update all affected instinct files.
1. Update `SPEC.md` and `docs/instincts.md`.
1. Update `standard.yaml` if the spec version changes.
1. Add migration guidance for breaking changes.
1. Submit a pull request explaining compatibility impact.

## Updating Profiles

1. Read `docs/instincts.md` and `adoption/repo-integration-guide.md`.
1. Update `profiles/*.profile.yaml` or add new profiles.
1. Ensure all `active_instincts` reference valid catalog entries.
1. Update docs if the profile introduces a new environment type.
1. Submit a pull request explaining the use case.

## Updating Conformance Fixtures

1. Read `conformance/README.md` and `docs/conformance.md`.
1. Update or add files in `conformance/cases/`.
1. Update `conformance/index.yaml` if adding new cases.
1. Ensure fixture behavior matches the current standard.
1. Submit a pull request with rationale for the change.

## Documentation Requirements

All contributions that change behavior MUST include:

- Updated or added YAML/Markdown documentation.
- Updated or added examples.
- Updated or added conformance fixtures if behavior changes.
- Updated `CHANGELOG.md` entry.

## Pull Request Checklist

Before submitting a pull request:

- [ ] All YAML files parse without errors.
- [ ] New files follow naming conventions.
- [ ] Instinct files follow the schema.
- [ ] Registry entries point to existing files.
- [ ] Docs match the schema and behavior.
- [ ] Examples and anti-examples are present.
- [ ] Conformance fixtures are updated if behavior changes.
- [ ] No implementation files were added.
- [ ] No runtime or CLI claims are made.
- [ ] `CHANGELOG.md` is updated.
- [ ] The pull request description explains the rationale and impact.
