# Instinct Overrides

Overrides let a project tighten a core or custom instinct for a specific environment without forking or editing the original file.

## Why Override

Core instincts are designed to be broadly safe. Some projects need stricter behavior:
- A regulated environment may require extra release checks.
- A public-facing project may forbid all unverified marketing claims.
- A security-sensitive project may escalate every dependency change.

Overrides provide this tightening in a separate, auditable YAML file.

## File Format

An override file lives outside `.instincts/` so it never modifies the original. Common locations:

```
.instincts-overrides/
  project/
    proof-first.override.yaml
  compliance/
    repo-safety.override.yaml
```

```yaml
override:
  target: core/proof-first
  namespace: project
  reason: |
    This project requires stricter release validation because we publish to a
    regulated marketplace with mandatory changelog and install verification.

  changes:
    priority: critical

    add_trigger_conditions:
      - user asks for npm publish
      - user asks for crates.io publish

    add_intervention_rules:
      - require install verification from a clean environment
      - require README quickstart validation

    add_watched_events:
      - before_release

    forbidden_changes:
      - remove watched events
      - lower priority
      - remove intervention rules

  weakening_allowed: false
```

## Rules

1. **Target reference**  
   `target` must be a fully qualified instinct ID.

2. **Namespace**  
   `namespace` identifies the override owner. It does not change the target instinct's namespace.

3. **Reason required**  
   Every override must include a written `reason`. Prefer specific operational or compliance rationale over vague preference.

4. **Additive only by default**  
   Overrides may add trigger conditions, watched events, intervention rules, escalation rules, confidence rules, and output contract sections.

5. **Strictness enforced**  
   Overrides must not lower `priority` or remove watched events explicitly listed in `forbidden_changes`.

6. **Weakening requires explicit opt-in**  
   To reduce priority, remove intervention rules, or lower escalation thresholds, set `weakening_allowed: true` and document the operational reason.

   ```yaml
   override:
     target: core/anti-slop
     namespace: hackathon
     reason: "Fast prototyping environment allows looser polish standards."

     changes:
       priority: medium

     weakening_allowed: true
     weakening_reason: "Speed matters more than polish during 24-hour events."
   ```

7. **Auditable**  
   Overrides are plain YAML. A runtime should log which override files were applied at startup.

## Merging Behavior

When applying overrides:

1. Start from the original instinct file.
2. Apply changes in `changes` in the order they appear.
3. Arrays merge: `add_trigger_conditions` appends; `add_watched_events` appends; `add_intervention_rules` appends.
4. Scalar fields replace.
5. Validate that no `forbidden_changes` were violated.
6. If `weakening_allowed` is false and a weakening change is detected, fail validation.

## Naming Convention

Use a directory hierarchy that matches the override's scope:

```
.instincts-overrides/
  env/
    ci.override.yaml
  team/
    platform.override.yaml
  project/
    release.override.yaml
```

Multiple override files targeting the same instinct merge in alphabetical order within their directory.
