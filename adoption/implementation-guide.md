# Implementation Guide

This document explains what a future runtime, CLI, MCP server, IDE plugin, or agent framework would need to implement to support Agent Instincts.

**This guide does not provide code. It does not define a CLI, package, or language-specific API.**

## Purpose

The implementation guide helps maintainers and contributors understand the boundary between the standard specification and a runtime implementation. It also helps runtime authors scope their work.

## Required Runtime Responsibilities

A runtime that claims runtime compatibility with `conformance/index.yaml` SHOULD:

- Discover `.instincts/*.instinct.yaml` files.
- Parse YAML from those files.
- Validate files against `schemas/instinct.schema.yaml`.
- Load the active profile from `profiles/*.profile.yaml`.
- Resolve extensions declared in `extends`.
- Apply overrides from well-known override paths.
- Detect watched events at the defined lifecycle hooks.
- Determine fired instincts given an event and context.
- Resolve conflicts between fired instincts.
- Return blocked actions, allowed actions, required next actions, and rationale.
- Evaluate conformance fixtures and report pass/fail status.

## Recommended Runtime Responsibilities

A production-ready runtime MAY also:

- Cache parsed instincts for performance.
- Support dynamic profile switching.
- Support namespace isolation for extensions.
- Emit structured logs for audited override application.
- Provide a discovery API for registry entries.
- Support hot-reloading of instincts during development.

## Non-Goals

This guide does not:

- Provide executable code.
- Define a CLI interface or commands.
- Define a package format or distribution method.
- Prescribe a specific language, framework, or protocol.
- Require network access for registry discovery.
- Enforce schema constraints without external tooling.

## Boundary With the Standard

The standard defines:

- File formats and required fields.
- Allowed events and their semantics.
- Conflict resolution rules.
- Override, extension, profile, and registry formats.
- Conformance fixtures and expected behavior.

The runtime defines:

- How to load files from disk or network.
- How to validate YAML and JSON Schema.
- How to hook into agent lifecycle events.
- How to present blocked actions and rationale to the user.
- How to log, cache, and extend the standard.

## Adoption Without Runtime Support

A repository can adopt Agent Instincts without a runtime. Adoption means:

- Copying `AGENTS.md`, `standard.yaml`, and selected instincts into the repo.
- Telling agents to read the files and follow the rules.
- Using the files as documentation and checks for human review.

No runtime, CLI, or package is required for adoption.

## Future Runtime Expectations

Future runtimes SHOULD expect the standard to evolve. They SHOULD:

- Pin a standard version rather than assuming latest behavior.
- Handle missing fields gracefully with documented defaults.
- Report which instincts fired and why.
- Allow users to override or extend instincts without modifying core files.
- Support the conformance fixture suite for behavioral validation.
