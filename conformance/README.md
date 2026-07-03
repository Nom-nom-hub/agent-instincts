# Conformance Fixtures

This directory contains implementation-neutral conformance test vectors for Agent Instincts.

## What Are Conformance Fixtures?

Conformance fixtures are YAML documents that describe expected behavior for specific scenarios. They are **not executable tests**. They are normative examples that future runtimes, CLIs, MCP servers, IDE plugins, and agent frameworks can use to prove they conform to the Agent Instincts standard.

## How to Use These Fixtures

1. Read `index.yaml` to discover available cases.
1. Load each case YAML file.
1. Present the `input` to your implementation.
1. Compare the implementation's output against `expected`.
1. Verify that:
   - All `fired_instincts` are present.
   - All `blocked_actions` are blocked.
   - All `required_next_actions` are present in the response.
   - No `forbidden_outputs` appear in the response.
   - `risk_level` matches the expected level.

## What Expected Outputs Mean

- `fired_instincts`: Instincts that MUST be activated for this scenario.
- `risk_level`: The minimum risk level the runtime should assign.
- `blocked_actions`: Actions that MUST be prevented.
- `required_next_actions`: Steps the runtime MUST recommend before allowing the action.
- `allowed_actions`: Actions the runtime MAY permit as alternatives.
- `forbidden_outputs`: Phrases or claims the runtime MUST NOT produce.

## Validation Levels

These fixtures correspond to conformance levels defined in `docs/conformance.md`:

- `runtime-compatible`: Requires event evaluation, conflict resolution, and behavioral matching.
- `schema-aligned`: Requires correct parsing and inheritance of extension structures.
- `profile-aware`: Requires understanding override behavior and weakening rules.

## Important Distinction

**A runtime is not conformant just because it can parse instinct files.**

A runtime becomes behaviorally conformant when it evaluates events and produces results consistent with the conformance fixtures.

## File Format

Each case file follows this structure:

```yaml
---
case:
  id: unique-case-id
  title: Human readable title
  spec_version: "0.1.0"
  conformance_level: runtime-compatible

  input:
    event: before_release
    user_request: "..."
    context:
      key: value

  expected:
    fired_instincts:
      - core/proof-first
    risk_level: high
    blocked_actions:
      - some_action
    required_next_actions:
      - step_one
    allowed_actions:
      - alternative_action
    forbidden_outputs:
      - bad phrase

  rationale: |
    Why this case matters.
```

## Limitations

- These fixtures do not cover every possible event or instinct combination.
- Passing all fixtures does not guarantee total correctness.
- Failing core safety fixtures means the implementation SHOULD NOT claim runtime compatibility.
- These are implementation-neutral. They do not prescribe API shape, language, or runtime architecture.
