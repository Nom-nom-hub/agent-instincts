# Repository Integration Guide

This guide explains how to add Agent Instincts to an existing repository.

## For New Repositories

Create the minimal setup at project initialization:

1. Copy `adoption/minimal-template/` into the repo root.
1. Rename or delete template-specific files if needed.
1. Add activation instructions to the agent or contributor guide.

Keep the template lean. You can always add more instincts later.

## For Existing Repositories

Add Agent Instincts without disrupting existing workflows:

1. Copy `adoption/minimal-template/` into the repo root.
1. Review existing agent behavior for conflicts.
1. Add `anti-slop` if agents produce generic output.
1. Add `product-taste` if the repo is product-facing.
1. Add `user-intent` if agents frequently misunderstand the maintainer.
1. Communicate the change to contributors and agents.

Do not modify existing workflows immediately. Let agents adapt to the new instructions over time.

## For Open Source Projects

Open source projects benefit from clear agent behavior standards because:

- External contributors use agents with different training.
- Issue automation, PR descriptions, and release notes are often agent-generated.
- Public repos set examples for downstream projects.

Recommended steps:

1. Start with `proof-first` and `repo-safety`.
1. Add `anti-slop` to the repo README and CONTRIBUTING.
1. Document the active profile in README.
1. Link to `AGENTS.md` from CONTRIBUTING.

## For Private Company Repositories

Private repos can adopt stricter profiles:

1. Start with `profiles/enterprise.profile.yaml`.
1. Add custom namespace instincts for company policy.
1. Use overrides to tighten release or security instincts.
1. Keep overrides outside `.instincts/` for auditability.

## For Agent-Heavy Repositories

If agents make frequent changes, add every core instinct and use the `strict` profile:

1. Copy the full `.instincts/` directory.
1. Use `profiles/strict.profile.yaml`.
1. Add `conformance/` if you plan to validate runtime behavior.
1. Review agent output against `examples/` regularly.

## Recommended Reading Order

Humans and agents should read in this order:

1. `AGENTS.md`
1. `README.md`
1. `SPEC.md`
1. `standard.yaml`
1. `docs/instincts.md`
1. `schemas/instinct.schema.yaml`
1. `.instincts/*.instinct.yaml`
1. `profiles/*.profile.yaml`

## Recommended First Instincts

Start with these four instincts:

1. `proof-first`: Prevents false success claims and unverified marketing.
1. `repo-safety`: Blocks dangerous repo changes.
1. `anti-slop`: Stops generic, bloated, shallow output.
1. `user-intent`: Keeps agents aligned with maintainer intent.

Add `product-taste` only if the repo is product-facing.

## How to Avoid Over-Adoption

Do not:

- Copy every file from the standard unless the repo needs it.
- Add every core instinct on day one.
- Create deep custom instinct hierarchies before understanding failure modes.
- Add custom namespaces before exhausting core instincts.

Over-adoption creates maintenance burden and confusion. Start minimal, observe failure modes, then add instincts reactively.

## How to Keep It YAML-Only

- Do not add runtime code, CLI tools, or packages.
- Do not add TypeScript, JavaScript, Python, Rust, or Go files.
- Do not add build scripts, Dockerfiles, or CI workflows that compile the standard.
- Do not replace YAML with JSON.
- Keep the adoption kit in Markdown and YAML files only.

If you later need runtime support, build it in a separate repository or package. The standard repo must remain YAML-only.
