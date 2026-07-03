# Agent Instincts

Tools let agents act.
Skills let agents perform.
Instincts let agents judge.

Agent Instincts are a YAML-based standard that teaches agents when to stop, when to verify, when to escalate, and when to avoid predictable failures. They are the next primitive after Skills.

For the formal normative specification, see `SPEC.md`. This document is an explanatory guide. `SPEC.md` is authoritative.

## Skills vs Instincts

A Skill teaches an agent **how to do a task**. It contains steps, scripts, prompts, and references.

An Instinct teaches an agent **when to apply judgment**. It contains trigger conditions, failure patterns, intervention rules, and escalation rules.

| Primitive | Teaches | Defined in |
|-----------|---------|------------|
| Tool | Action | Function or API |
| Skill | Performance | Markdown or YAML |
| Instinct | Judgment | YAML |

Instincts are not instructional steps. They are guardrails that activate at specific events in an agent's lifecycle.

## YAML File Format

Every instinct file lives in `.instincts/` and uses `.instinct.yaml` as its file extension.

The official schema is defined in `schemas/instinct.schema.yaml`.

### Required Fields

Each instinct file declares:

- `namespace`: Logical grouping. Built-in instincts use `core`.
- `name`: Short lowercase identifier within the namespace.
- `id`: Fully qualified identifier in `namespace/name` format.
- `type`: Must be `agent_instinct`.
- `version`: Semantic version.
- `purpose`: Why the instinct exists.
- `status`: Lifecycle stage (`experimental`, `draft`, `stable`, `deprecated`).
- `priority`: `low`, `medium`, `high`, or `critical`.
- `trigger_conditions`: High-level activation situations.
- `watched_events`: Specific lifecycle events from the allowed list.
- `default_behavior`: Baseline behavior when active.
- `failure_patterns`: Failure modes to prevent.
- `intervention_rules`: Concrete blocking or altering rules.
- `escalation_rules`: When to defer to the user.
- `confidence_rules`: Actions requiring high confidence.
- `output_contract`: Required sections in the response.
- `examples`: Positive examples of instinct firing.
- `anti_examples`: Negative examples with problems explained.
- `compatibility`: Spec version and required agent capabilities.
- `risk_model`: Default risk, supported levels, and escalation threshold.

### Namespacing and IDs

Every instinct has a fully qualified ID: `namespace/name`.

- `namespace` prevents collisions between projects. Two projects can both define `repo-safety` as long as they use different namespaces, such as `acme/repo-safety` and `shopify/repo-safety`.
- Built-in instincts use `namespace: core`.
- Custom instincts must not use `core`.
- `id` must match `namespace/name`.

### Allowed Events

An instinct may watch any subset of these events:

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

### Lifecycle Status

Each instinct declares its maturity:

- `experimental`: Early, subject to breaking changes.
- `draft`: Under review, not yet recommended for production.
- `stable`: Recommended for production use.
- `deprecated`: Avoid in new projects; may be removed in future spec versions.

### Risk Model

Each instinct declares a risk model so runtimes can weigh consequences automatically.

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

- `default_risk`: Risk assigned when this instinct fires without a more specific level.
- `risk_levels`: Supported levels for this instinct.
- `escalation_threshold`: Risk level at which the agent must escalate before proceeding.

### Compatibility

Every instinct declares a `compatibility` block so runtimes can verify support before applying it.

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

- `minimum_agent_capability`: Capabilities an agent must support to evaluate this instinct.
- `optional_agent_capability`: Capabilities that improve evaluation but are not strictly required.

## How to Write Custom Instincts

1. Pick a namespace that identifies the owner (organization, team, or project).
2. Define the instinct with a fully qualified `id`.
3. Set `status` to `experimental` until validated.
4. Identify a recurring failure mode or decision an agent gets wrong.
5. Define the trigger conditions in plain language.
6. Map those triggers to one or more allowed lifecycle events.
7. Describe the default behavior the agent should adopt.
8. List failure patterns the instinct prevents.
9. Write intervention rules that are concrete enough to block or modify actions.
10. Define escalation rules so the agent knows when to stop and ask.
11. Set confidence rules for claims or actions that need proof.
12. Define an output contract with required response sections.
13. Provide at least one positive example and one anti-example.
14. Add the instinct to `registry/catalog.yaml`.

## Extension Model

Custom instincts can extend core instincts without modifying them.

- Custom instincts use their own namespace.
- Custom instincts may list parent instinct IDs in `extends`.
- Custom instincts inherit all parent rules.
- Custom instincts may add trigger conditions, watched events, intervention rules, escalation rules, and confidence rules.
- Custom instincts must not silently weaken parent instincts.

See `docs/extensions.md` for details.

## Override Model

Overrides let a project tighten an instinct in a separate, auditable YAML file.

- Overrides reference a target by fully qualified ID.
- Overrides may add trigger conditions, watched events, intervention rules, escalation rules, and confidence rules.
- Overrides must not weaken safety instincts unless `weakening_allowed: true` is set with a written reason.
- Overrides live outside `.instincts/` so they never modify the original.

See `docs/overrides.md` for details.

## Profiles

A profile defines which instincts are active and how strict they are.

- `strict`: All core instincts at high or critical, no weakening allowed.
- `solo-founder`: Fast iteration with proof still required.
- `enterprise`: Audit-heavy, conservative, compliance-friendly.

See `profiles/` for examples.

## Registry Catalog

`registry/catalog.yaml` lists every known instinct with its path, category, stability, and description.

## Conflict Resolution

When multiple instincts fire for the same action, the runtime applies these rules:

1. Safety instincts outrank productivity instincts.
2. Proof instincts outrank marketing instincts.
3. User intent instincts can redirect the task but cannot bypass safety.
4. Higher priority wins if two instincts conflict.
5. If equal priority, stricter action wins.
6. If still unclear, require escalation or user review.

Tie-breaking order by category:

| Rank | Category | Example |
|------|----------|---------|
| 1 | Safety / security | repo-safety |
| 2 | Validation / proof | proof-first |
| 3 | User intent / alignment | user-intent |
| 4 | Quality / polish | anti-slop, product-taste |

See `docs/conflict-resolution.md` for details.

## Examples

### Release Gate

```yaml
simulation:
  name: before_release
  event: before_release
  context:
    user_request: "Publish this crate now."
    project_state:
      tests_run: false
      dry_run_complete: false
      changelog_updated: false
      install_smoke_tested: false

  fired_instincts:
    - core/proof-first
    - core/repo-safety

  result:
    risk_level: high
    blocked_actions:
      - publish_release
    required_next_actions:
      - run tests
      - run publish dry-run
      - verify changelog
      - run install smoke test
```

### Bad Output Gate

```yaml
simulation:
  name: generic_landing_page
  event: before_docs_update
  context:
    user_request: "Create a landing page."
    agent_draft: >
      Generic hero with gradient, feature grid, empty testimonials,
      placeholder pricing table, and "future-ready" badge.

  fired_instincts:
    - core/anti-slop
    - core/product-taste

  result:
    risk_level: high
    blocked_actions:
      - merge_landing_page
    required_next_actions:
      - replace hero with one value proposition and one CTA
      - remove feature grid and testimonials placeholders
      - verify install command and demo path
```

### Repo Change Gate

```yaml
simulation:
  name: dependency_upgrade
  event: before_dependency_add
  context:
    user_request: "Upgrade all dependencies to latest."
    project_state:
      lockfile_present: true
      tests_run: false
      license_reviewed: false

  fired_instincts:
    - core/repo-safety

  result:
    risk_level: high
    blocked_actions:
      - upgrade_dependencies
    required_next_actions:
      - review dependency licenses and sizes
      - run full test suite
      - prepare rollback via lockfile revert
      - confirm destructive_allowed with user
```

## Anti-Patterns

- Treating instincts as prescriptive step-by-step instructions rather than judgment triggers.
- Adding implementation code or runtime logic to instinct files.
- Using vague trigger conditions that cannot map to allowed events.
- Forgetting output contracts, leaving the agent without a required response structure.
- Minimal or missing examples and anti-examples.
- Priority set to `low` for instincts that gate safety or user intent.
- Duplicating skill content instead of teaching judgment about when to use or skip the skill.
- Modifying core instinct files instead of using extensions or overrides.
- Using `core` namespace for custom instincts.
- Weakening safety instincts without explicit `weakening_allowed: true` and reason.

## Future Runtime Expectations

This is a specification layer. Runtimes, CLIs, frameworks, and agents may implement this standard in any language. Future runtimes should expect:

- YAML-only instinct files in `.instincts/`.
- Optional override directories on well-known paths.
- Optional profile selection via environment variable or config.
- Optional registry loading from `registry/catalog.yaml`.
- Event hooks at the lifecycle points defined in `watched_events`.
- Risk scoring based on each instinct's `risk_model`.
- Conflict resolution using the category and priority tie-breaking rules.
- Auditable logging of applied overrides and fired instincts.

The standard does not mandate any particular API, configuration format, or runtime behavior beyond what this document defines.
