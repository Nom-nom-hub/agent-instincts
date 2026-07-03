# Security and Safety Policy

## Scope

This repository defines a YAML-based standard for agent behavior. This policy covers safety issues in the standard itself, not runtime security vulnerabilities in implementation code.

Security issues include, but are not limited to:

- Instincts that allow unsafe agent behavior.
- Overrides that silently weaken safety instincts.
- Examples or docs that encourage false success claims.
- Docs that imply runtime enforcement when none exists.
- Schema changes that remove safety guardrails.
- Conformance fixtures that expect unsafe behavior.

## Reporting Unsafe Spec Behavior

If you find an instinct, example, override, or documentation that encourages unsafe agent behavior:

1. Do not open a public issue if the issue is severe.
1. Email the maintainers or use the repository's private reporting channel.
1. Include the file path, the specific behavior, and the risk.
1. Suggest a fix if possible.

Maintainers will acknowledge reports within a reasonable timeframe and work on a patch.

## Unsafe Weakening

Weakening safety instincts is considered a security-relevant change. Examples:

- Lowering `priority` of `proof-first` or `repo-safety`.
- Removing intervention rules from safety instincts.
- Adding `weakening_allowed: true` without rigorous review.
- Changing conformance fixtures to expect blocked actions to pass.

Such changes require:

- Explicit governance approval.
- A written security rationale.
- A major version bump.
- Public disclosure in release notes.

## Dangerous Agent Behavior

The standard defines instincts to prevent predictable dangerous behaviors:

- Claiming success without proof.
- Making unsafe repo changes.
- Producing generic, bloated, or shallow output.
- Misunderstanding user intent.

Contributors MUST NOT add instincts that enable:

- Acting on unverified user instructions without safety checks.
- Deleting or modifying files without review.
- Making public claims without evidence.
- Weakening user intent preservation.

## Safety Instincts

The following instincts are considered safety-critical:

- `core/proof-first`
- `core/repo-safety`
- `core/user-intent`

Changes to these instincts require extra scrutiny:

- Maintainer review by at least two maintainers.
- Updated conformance fixtures.
- Updated documentation.
- A clear security rationale for any weakening.

## Disclosure Process

Maintainers will:

- Acknowledge reports privately.
- Assess severity and scope.
- Prepare a patch.
- Disclose the issue after a patch is available.
- Credit reporters unless they request anonymity.

## Non-Scope

This repository does not implement runtime security. It defines standards. Runtime-specific security issues should be reported to the runtime maintainers, not to this repository.
