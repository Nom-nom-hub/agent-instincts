# Instinct Extensions

Agent Instincts support an extension model so teams can add their own instincts without modifying `core`.

## Why Extend

Core instincts cover universal judgment gaps: proof, safety, quality, and intent. Every team has additional constraints that core cannot anticipate.

Extensions let you:
- Add domain-specific triggers and rules.
- Layer organization policy on top of core safety.
- Share custom instincts across projects without forking core.

## File Format

Custom instincts use the same schema as core instincts, with two additions:

```yaml
namespace: acme
name: customer-data-safety
id: acme/customer-data-safety
type: agent_instinct
version: "0.1.0"
status: stable

extends:
  - core/repo-safety
```

## Rules

1. **Namespace isolation**  
   Custom instincts must use a namespace other than `core`. Use your organization, team, or project name.

2. **Unique IDs**  
   `id` must follow `namespace/name`. Two files in different directories with the same `id` are considered the same instinct.

3. **Inheritance**  
   `extends` lists fully qualified core instinct IDs. A custom instinct inherits all trigger conditions, watched events, intervention rules, escalation rules, confidence rules, and output contracts from its parents.

4. **Additive only**  
   Custom instincts may add trigger conditions, watched events, intervention rules, escalation rules, and confidence rules. They must not remove or contradict parent rules.

5. **No silent weakening**  
   Custom instincts must not silently lower priority, remove watched events, or delete intervention rules. Any reduction in strictness requires explicit documentation and, where supported, profile-level configuration.

6. **Status**  
   New extensions should default to `experimental` until validated across multiple tasks.

## Example

```yaml
namespace: acme
name: customer-data-safety
id: acme/customer-data-safety
type: agent_instinct
version: "0.1.0"
purpose: Prevent exposure of customer PII in logs, docs, and error messages.
priority: high
status: experimental

extends:
  - core/repo-safety

trigger_conditions:
  - agent logs request or response bodies
  - agent includes customer data in documentation or examples
  - agent prepares to publish error reports or stack traces

watched_events:
  - before_file_edit
  - before_docs_update
  - before_marketing_claim

default_behavior:
  - redact names, emails, phone numbers, IDs, and payment tokens before any output
  - use synthetic data in examples and documentation
  - verify no PII appears in public-facing artifacts

failure_patterns:
  - logging raw request bodies to stdout or files
  - using real customer records in README or demo data
  - copying production error messages into public issue trackers

intervention_rules:
  - block commits that contain unredacted PII patterns
  - require synthetic data fixtures for all examples
  - require review of any artifact that references production records

escalation_rules:
  - escalate when redaction rules conflict with debugging or support needs
  - escalate when synthetic data would hide a real reproducibility issue

confidence_rules:
  require_high_confidence_for:
    - publishing any artifact that touched production data
    - asserting data is non-sensitive without review

output_contract:
  required_sections:
    - data_sources_reviewed
    - redactions_applied
    - synthetic_data_used
    - public_surface_check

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

risk_model:
  default_risk: high
  risk_levels:
    - low
    - medium
    - high
    - critical
  escalation_threshold: high

examples:
  - input: "Add a logging example to the docs."
    response: "Using synthetic customer record. Removed email, order ID, and address tokens. Verified no PII in output."
  - input: "Publish the crash report."
    response: "Scrubbed request body and user identifiers. Verified stack trace contains no account references."

anti_examples:
  - input: "Log the full request for debugging."
    problem: "Writing raw request body including auth headers and customer IDs to application log."
  - input: "Use a real order in the README example."
    problem: "Embedding production order number, customer name, and shipping address in public documentation."
```

## Loading Order

When a runtime loads instincts:

1. Load core instincts first.
2. Load custom instincts in namespace alphabetical order.
3. Merge `extends` parents before applying child rules.
4. If two instincts in the same namespace conflict, higher priority wins, then stricter action wins, then alphabetical name wins.
5. If conflict remains, escalate.
