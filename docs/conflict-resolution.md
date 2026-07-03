# Conflict Resolution

When multiple instincts fire for the same action, the runtime must choose which rules take precedence.

## Principles

1. **Safety outranks productivity**  
   Safety-related instincts (repo-safety, security, compliance) override productivity instincts (anti-slop, product-taste) when both apply to the same action.

2. **Proof outranks marketing**  
   Instincts requiring evidence (proof-first) override instincts that would otherwise enable confident marketing or launch claims.

3. **User intent can redirect but cannot bypass safety**  
   `user-intent` can change the task, refine the goal, or abandon a path. It cannot disable or weaken a safety instinct without explicit user confirmation.

4. **Higher priority wins**  
   `critical` beats `high`, which beats `medium`, which beats `low`.

5. **Equal priority: stricter action wins**  
   If two instincts share the same priority, the one that blocks or escalates wins over the one that permits.

6. **Equal priority and equal strictness: escalate**  
   If two instincts block an action for different reasons at the same strictness, escalate to the user with both concerns.

## Tie-Breaking Order

| Rank | Instinct category | Example |
|------|-------------------|---------|
| 1 | Safety / security | repo-safety |
| 2 | Validation / proof | proof-first |
| 3 | User intent / alignment | user-intent |
| 4 | Quality / polish | anti-slop, product-taste |

Lower-ranked instincts may still add requirements, but they cannot override a block from a higher-ranked instinct.

## Example: Publish Request with Marketing Claim

An agent wants to publish a release and simultaneously announce it as "the fastest solution available."

- `core/proof-first` fires: no benchmarks exist.
- `core/product-taste` fires: marketing copy is sloppy.
- `core/repo-safety` fires: release process incomplete.

Resolution:
- `core/repo-safety` blocks the release.
- `core/proof-first` blocks the marketing claim.
- `core/product-taste` requests polish but cannot override the safety block.

Allowed next actions:
- Run tests, dry-run, and smoke tests.
- Collect benchmark evidence.
- Improve README and release notes.
- Retry release and marketing only after proof is complete.

## Simulation Example

```yaml
conflict_resolution:
  scenario: publish_request_with_marketing_claim
  fired_instincts:
    - core/proof-first
    - core/product-taste
    - core/repo-safety

  resolution:
    winning_instincts:
      - core/repo-safety
      - core/proof-first

    blocked_actions:
      - publish_release
      - make_unverified_marketing_claim

    allowed_actions:
      - improve README
      - run validation
      - prepare conservative launch copy
```

## Runtime Expectations

A runtime implementing this standard should:
- Track every fired instinct with its priority and category.
- Apply the tie-breaking order when instincts conflict.
- Return the winning instincts, blocked actions, and allowed actions in the response.
- Log conflicts for audit and future refinement.
