# Naming Rules

Consistent naming makes the standard predictable and machine-readable.

## Namespaces

- MUST be lowercase alphanumeric with hyphens.
- MUST match pattern `^[a-z0-9-]+$`.
- SHOULD be short and descriptive.
- Built-in instincts MUST use `core`.
- Custom instincts MUST NOT use `core`.

Examples:
- `core`
- `acme`
- `shopify`

## Instinct Names

- MUST be lowercase alphanumeric with hyphens.
- MUST match pattern `^[a-z0-9-]+$`.
- SHOULD describe the judgment behavior, not the implementation.
- SHOULD be nouns or noun phrases.

Examples:
- `proof-first`
- `repo-safety`
- `anti-slop`

Bad examples:
- `checkTests` (camelCase)
- `repo_safety` (snake_case)
- `RepoSafety` (PascalCase)

## IDs

- MUST follow `namespace/name`.
- MUST match pattern `^[a-z0-9-]+/[a-z0-9-]+$`.
- MUST be unique across the entire standard.
- SHOULD be used in all references, profiles, overrides, and registry entries.

Examples:
- `core/proof-first`
- `acme/customer-data-safety`

## YAML Keys

- MUST use snake_case.
- MUST be lowercase.
- SHOULD be descriptive.

Examples:
- `trigger_conditions`
- `watched_events`
- `required_sections`

Bad examples:
- `triggerConditions`
- `TriggerConditions`
- `watched-events`

## File Names

- MUST use kebab-case for the instinct name.
- MUST use `.instinct.yaml` extension.
- MUST be lowercase.

Examples:
- `proof-first.instinct.yaml`
- `repo-safety.instinct.yaml`

Bad examples:
- `proofFirst.instinct.yaml`
- `PROOF-FIRST.instinct.yaml`
- `proof-first.yml`

## Profiles

- MUST use `<name>.profile.yaml`.
- MUST use kebab-case for the name.

Examples:
- `strict.profile.yaml`
- `solo-founder.profile.yaml`
- `enterprise.profile.yaml`

## Conformance Cases

- MUST use lowercase kebab-case.
- MUST use `.yaml` extension.

Examples:
- `before-release.yaml`
- `destructive-file-edit.yaml`
- `weakening-override.yaml`
