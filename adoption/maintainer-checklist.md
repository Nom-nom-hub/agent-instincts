# Maintainer Checklist

This checklist helps repository maintainers adopt and maintain Agent Instincts without turning the spec repo into an implementation.

## Before Adding Agent Instincts

- [ ] Decide on conformance level: syntax-valid, schema-aligned, profile-aware, or runtime-compatible.
- [ ] Choose an active profile or define a custom one.
- [ ] Copy the minimal template or full standard package.
- [ ] Verify all YAML files parse correctly.
- [ ] Verify registry paths point to existing files (if using the registry).
- [ ] Add `AGENTS.md` to the repo root.
- [ ] Document activation instructions for agents and contributors.

## After Adding Agent Instincts

- [ ] Communicate the new standard to contributors.
- [ ] Add `AGENTS.md` to contributor guides and onboarding.
- [ ] Review agent output for compliance in the first few runs.
- [ ] Tune trigger conditions based on real agent behavior.
- [ ] Add examples that match the repo's actual failure modes.
- [ ] Update `standard.yaml` metadata if needed.

## Before Accepting Agent Changes

- [ ] Did the agent read `AGENTS.md` before making changes?
- [ ] Did the agent follow the active profile?
- [ ] Did the agent verify before claiming success?
- [ ] Did the agent produce specific, concrete output (not slop)?
- [ ] Did the agent update docs when changing behavior?
- [ ] Did the agent avoid adding runtime or package files?
- [ ] Did the agent avoid weakening safety instincts?

## Before Release

- [ ] Run validation on all YAML files.
- [ ] Verify schema alignment if claiming Level 1 conformance.
- [ ] Verify registry entries if claiming Level 2 conformance.
- [ ] Verify profile references if claiming Level 3 conformance.
- [ ] Verify behavioral conformance fixtures if claiming Level 4 conformance.
- [ ] Do not claim runtime compatibility without a runtime checking conformance fixtures.

## Before Claiming Runtime Compatibility

- [ ] A runtime exists and is maintained.
- [ ] The runtime reads `.instincts/` and evaluates events.
- [ ] The runtime resolves conflicts.
- [ ] The runtime respects blocking behavior.
- [ ] The runtime preserves safety priority.
- [ ] The runtime passes all core safety conformance fixtures.
- [ ] The runtime is tested, not just documented.

## Important Rules

- Do not accept agent claims of success without validation.
- Do not accept runtime compatibility claims without actual runtime behavior.
- Do not let agents weaken safety instincts silently.
- Do not let agents add implementation code to a YAML-only standard repo.
- Do not rename core instincts without updating docs, examples, profiles, and registry.
