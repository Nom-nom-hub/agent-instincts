# Agent Instincts Specification

## Status

This specification is **draft**. It is ready for implementation, feedback, and refinement. Breaking changes are possible before reaching `stable`.

## Abstract

This document defines **Agent Instincts**, a YAML-based standard for behavioral reflex specifications that sit above agent Skills. An Instinct teaches an agent **what to notice**, **when to stop**, **when to verify**, **when to escalate**, and **when to avoid predictable failure**.

The standard is implementation-neutral. It defines file formats, semantics, and behavior contracts without prescribing a runtime, CLI, or language-specific SDK.

## Terminology

- **Agent**: An autonomous system capable of reading YAML, evaluating context, and modifying its behavior.
- **Skill**: A markdown or YAML document that teaches an agent **how to do a task**.
- **Instinct**: A YAML document that teaches an agent **when to apply judgment**.
- **Tool**: A function or API that lets an agent act.
- **Event**: A lifecycle hook at which instincts are evaluated.
- **Namespace**: A logical owner prefix that prevents ID collisions across projects.
- **Profile**: A configuration that selects and configures active instincts for an environment.
- **Override**: An additive YAML document that tightens an existing instinct without modifying it.
- **Extension**: A custom instinct that inherits from one or more core instincts.
- **Registry**: A catalog of known instincts with metadata.

## Core Model

Agent Instincts are the next primitive after Skills.

| Primitive | Teaches | Defined in |
|-----------|---------|------------|
| Tool | Action | Function or API |
| Skill | Performance | Markdown or YAML |
| Instinct | Judgment | YAML |

Instincts MUST NOT duplicate Skill content. Instincts teach judgment about **when** to act, not **how** to act.

## Instinct File Requirements

An instinct file:

- MUST be YAML.
- MUST use the `.instinct.yaml` file extension.
- MUST live in `.instincts/` or a custom namespaced directory.
- MUST conform to `schemas/instinct.schema.yaml`.
- MUST declare `namespace`, `name`, `id`, `type`, `version`, `status`, `purpose`, `priority`, `trigger_conditions`, `watched_events`, `default_behavior`, `failure_patterns`, `intervention_rules`, and `output_contract`.
- MUST use `type: agent_instinct`.
- MUST use `id` in `namespace/name` format.
- MUST use only allowed events in `watched_events`.
- SHOULD include `examples` and `anti_examples`.
- SHOULD include `compatibility` and `risk_model`.
- MAY include `extends` for custom instincts inheriting from core instincts.

## Required Fields

| Field | Type | Requirement |
|-------|------|-------------|
| `namespace` | string | REQUIRED. Must match pattern `^[a-z0-9-]+$`. Built-in instincts MUST use `core`. |
| `name` | string | REQUIRED. Must match pattern `^[a-z0-9-]+$`. |
| `id` | string | REQUIRED. Must match `namespace/name`. |
| `type` | string | REQUIRED. MUST equal `agent_instinct`. |
| `version` | string | REQUIRED. Semantic version string. |
| `status` | string | REQUIRED. MUST be one of: `experimental`, `draft`, `stable`, `deprecated`. |
| `purpose` | string | REQUIRED. Human-readable explanation. |
| `priority` | string | REQUIRED. MUST be one of: `low`, `medium`, `high`, `critical`. |
| `trigger_conditions` | array of strings | REQUIRED. |
| `watched_events` | array of strings | REQUIRED. |
| `default_behavior` | array of strings | REQUIRED. |
| `failure_patterns` | array of strings | REQUIRED. |
| `intervention_rules` | array of strings | REQUIRED. |
| `output_contract` | object | REQUIRED. MUST contain `required_sections`. |
| `examples` | array of objects | REQUIRED. |
| `anti_examples` | array of objects | REQUIRED. |

## Optional Fields

| Field | Type | Requirement |
|-------|------|-------------|
| `compatibility` | object | RECOMMENDED. MUST contain `instinct_spec_version`, `minimum_agent_capability`, `optional_agent_capability`. |
| `risk_model` | object | RECOMMENDED. MUST contain `default_risk`, `risk_levels`, `escalation_threshold`. |
| `extends` | array of strings | OPTIONAL. For custom instincts only. Lists parent instinct IDs. |
| `escalation_rules` | array of strings | REQUIRED unless covered by `default_behavior`. |
| `confidence_rules` | object | RECOMMENDED. MUST contain `require_high_confidence_for` if present. |

## Namespacing

Namespaces prevent ID collisions across projects.

- `namespace` MUST be lowercase alphanumeric with hyphens.
- Built-in instincts MUST use `namespace: core`.
- Custom instincts MUST NOT use `core`.
- Two instincts in the same namespace MUST have unique `name` values.
- The fully qualified ID is `namespace/name`.

## ID Format

The `id` field MUST follow this pattern:

```
^[a-z0-9-]+/[a-z0-9-]+$
```

Examples:

- `core/proof-first`
- `acme/customer-data-safety`
- `shopify/repo-safety`

IDs MUST be unique across the entire standard.

## Events

Instincts activate at lifecycle events. An instinct MAY watch any subset of the allowed events.

Allowed events:

- `before_file_edit`
- `before_shell_command`
- `before_dependency_add`
- `before_architecture_change`
- `before_release`
- `before_claiming_success`
- `after_test_failure`
- `after_user_correction`
- `after_validation_failure`
- `before_docs_update`
- `before_marketing_claim`
- `before_public_api_change`
- `before_security_change`

Runtimes MAY support additional events, but such extensions are outside this specification.

## Risk Model

Each instinct MAY declare a risk model so runtimes can weigh consequences automatically.

```yaml
risk_model:
  default_risk: high
  risk_levels:
    - low
    - medium
    - high
    - critical
  escalation_threshold: high
```

- `default_risk` MUST be one of the values in `risk_levels`.
- `escalation_threshold` MUST be one of the values in `risk_levels`.
- When an instinct fires and the effective risk meets or exceeds `escalation_threshold`, the agent MUST escalate to the user before proceeding.

## Compatibility Metadata

Each instinct SHOULD declare compatibility requirements to help runtimes determine support.

```yaml
compatibility:
  instinct_spec_version: "0.1.0"
  minimum_agent_capability:
    - read_yaml
    - follow_instructions
    - evaluate_context
  optional_agent_capability:
    - event_hooks
    - risk_scoring
    - tool_gating
```

- `instinct_spec_version` MUST be a semantic version string.
- `minimum_agent_capability` MUST be a list of strings.
- `optional_agent_capability` MUST be a list of strings if present.

## Extensions

Custom instincts MAY extend core instincts using the `extends` field.

```yaml
namespace: acme
name: customer-data-safety
id: acme/customer-data-safety
extends:
  - core/repo-safety
```

Rules:

- Custom instincts MUST use a namespace other than `core`.
- Custom instincts MUST NOT silently weaken parent instincts.
- Custom instincts MAY add trigger conditions, watched events, intervention rules, escalation rules, and confidence rules.
- Custom instincts MUST NOT remove or contradict parent rules.
- A runtime MUST merge parents before applying child rules.

## Overrides

Overrides let a project tighten an instinct without modifying the original file.

An override:

- MUST target a fully qualified instinct ID.
- MUST provide a written `reason`.
- MUST be additive by default.
- MUST NOT weaken safety instincts unless `weakening_allowed: true` is set with a `weakening_reason`.
- MUST live outside `.instincts/` so the original file remains unchanged.

Overrides are auditable YAML. A runtime SHOULD log applied overrides at startup.

## Profiles

A profile selects active instincts and configures strictness for an environment.

```yaml
profile:
  name: strict
  version: "0.1.0"

active_instincts:
  - core/proof-first
  - core/anti-slop

strictness:
  default: high
  overrides:
    core/repo-safety: critical

behavior:
  allow_weakening_overrides: false
  require_proof_before_success_claims: true
```

## Registry Catalog

`registry/catalog.yaml` lists public instincts with metadata.

An entry:

- MUST use a fully qualified `id`.
- MUST include `path`, `category`, `stability`, and `description`.
- MUST set `stability: experimental` for new entries.
- SHOULD update `updated_at` when changed.

## Conflict Resolution

When multiple instincts fire for the same action, the runtime MUST apply the following rules in order:

1. Safety instincts outrank productivity instincts.
2. Proof instincts outrank marketing instincts.
3. User intent instincts can redirect the task but cannot bypass safety.
4. Higher priority wins (`critical` > `high` > `medium` > `low`).
5. If equal priority, stricter action wins (block > escalate > warn).
6. If still unclear, escalate to the user.

Category ranking:

| Rank | Category | Example |
|------|----------|---------|
| 1 | Safety / security | repo-safety |
| 2 | Validation / proof | proof-first |
| 3 | User intent / alignment | user-intent |
| 4 | Quality / polish | anti-slop, product-taste |

## Conformance Fixtures

The repository includes conformance fixtures in `conformance/`. These fixtures are normative examples that define expected behavior for specific events.

A fixture:

- MUST identify the event, user request, and context.
- MUST list expected fired instincts.
- MUST list expected blocked actions.
- MUST list required next actions.
- MUST list forbidden outputs.
- MAY list allowed alternative actions.
- MUST include a rationale.

Implementations SHOULD run against `conformance/index.yaml` and all referenced case files.

Failing a core safety fixture means the implementation SHOULD NOT claim runtime compatibility. Passing all fixtures does not guarantee total correctness, but it provides evidence of behavioral conformance.

## Conformance

This specification defines conformance levels in `docs/conformance.md`.

See `docs/validator-guidance.md` for detailed validator expectations, severity definitions, and result formats.

See `examples/invalid/` for documented invalid examples showing common validation failures.

## Non-Goals

This specification explicitly does not define:

- Runtime execution semantics beyond YAML evaluation contracts.
- CLI interfaces or commands.
- Package distribution or language-specific SDKs.
- Network protocols for sharing instincts.
- Mandatory integration with any agent framework.
- Enforcement of schema constraints without external tooling.

## Future Work

Future revisions MAY add:

- Additional allowed events.
- Additional optional fields in the schema.
- Formal conformance test suites.
- Version negotiation between profiles and instincts.
- Remote registry protocols.

## Adoption

A repository MAY adopt Agent Instincts at multiple levels:

- **Documentation-only**: Copy `AGENTS.md`, `standard.yaml`, and selected instincts. No runtime or validation required.
- **Schema-aligned**: Validate instinct files against `schemas/instinct.schema.yaml`.
- **Profile-aware**: Activate instincts through `profiles/*.profile.yaml`.
- **Runtime-compatible**: Implement event evaluation, conflict resolution, and behavioral conformance checks.

Adoption does not require a runtime, CLI, or package. It requires only YAML and Markdown files that agents and humans can read.

See `adoption/` for templates, guides, and checklists.

## Versioning

Agent Instincts uses semantic versioning for the standard. See `docs/versioning.md` for details.

## Stability

Each instinct declares a `status` field: `experimental`, `draft`, `stable`, or `deprecated`. See `docs/stability.md` for definitions.

## Deprecation

Deprecated instincts and fields remain documented but should not be used for new work. See `docs/deprecation.md` for the deprecation policy.

## Compatibility

This specification defines compatibility expectations for adopters and implementers. See `docs/compatibility.md` for details on backward compatibility, forward compatibility, schema compatibility, and compatibility claims.
