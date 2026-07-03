# Quickstart

## Minimal Adoption

Copy these files into the root of your repository:

```
AGENTS.md
standard.yaml
.instincts/
  proof-first.instinct.yaml
  repo-safety.instinct.yaml
profiles/
  strict.profile.yaml
```

Then tell your agent:

```
Read AGENTS.md first. Follow active instincts before editing, releasing, claiming success, or making risky changes.
```

This is the smallest useful setup. It prevents the two most common agent failure modes: false success claims and unsafe repo changes.

## Recommended Adoption

Add the full explanation layer:

```
AGENTS.md
standard.yaml
SPEC.md
schemas/instinct.schema.yaml
.instincts/
profiles/
docs/instincts.md
```

This keeps the repo agent-readable and gives humans a place to look when rules need to change.

## Full Adoption

Copy the entire standard package:

```
AGENTS.md
SPEC.md
standard.yaml
CHANGELOG.md
README.md
schemas/
docs/
.instincts/
examples/
profiles/
registry/
conformance/
```

Use full adoption when the project is public, heavily agent-maintained, or preparing for runtime integration.

## What to Tell Your Agent

After adoption, give agents this instruction:

```
Read AGENTS.md first. Follow active instincts before editing, releasing, claiming success, or making risky changes.
```

Agents should:

- Treat `AGENTS.md` as the source of truth for repo-specific behavior.
- Read the active profile before starting work.
- Check whether an instinct applies before producing output.
- Stop and ask the maintainer when blocked by an instinct.

## Verification

After copying files, verify:

- YAML files parse without errors.
- `standard.yaml` is present at the repo root.
- `AGENTS.md` is present at the repo root.
- `.instincts/` contains at least one `.instinct.yaml`.
- `profiles/` contains at least one `.profile.yaml`.

No runtime, CLI, or package is required for adoption.
