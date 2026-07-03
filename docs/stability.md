# Stability

Each instinct file declares a `status` field that indicates its maturity and stability.

## experimental

The instinct is early and subject to breaking changes.

- MAY change without warning.
- MAY be removed in a future version.
- SHOULD NOT be used in production without review.
- SHOULD be tested in non-critical environments first.

## draft

The instinct is under review and not yet recommended for production.

- Expected to change based on feedback.
- MAY have incomplete examples or edge cases.
- SHOULD NOT be relied upon for critical safety behavior.
- MAY become stable or be deprecated.

## stable

The instinct is recommended for production use.

- Behavior is well defined.
- Examples and anti-examples are present.
- Conformance fixtures exist if behavior is complex.
- Changes require deprecation warnings for breaking modifications.
- SHOULD be reviewed carefully before modification.

## deprecated

The instinct still works but should not be used for new work.

- Still recognized by runtimes for backward compatibility.
- MAY be removed in a future major version.
- SHOULD have a replacement instinct or migration path documented.
- SHOULD not be added to new profiles by default.

## Stability and Profiles

Profiles SHOULD avoid adding `experimental` or `draft` instincts to strict production profiles unless explicitly configured.

The `strict` profile SHOULD only reference `stable` instincts.

## Stability and Registry

The registry MUST mark new entries as `experimental` until they have been validated across multiple tasks and reviewed by maintainers.

Registry entries SHOULD update `stability` from `experimental` to `draft` or `stable` only after review.
