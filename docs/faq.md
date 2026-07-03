# FAQ

## Is this a replacement for Skills?

No. Skills and Instincts are complementary.

- A Skill teaches an agent **how to do a task**.
- An Instinct teaches an agent **when to apply judgment** about that task.

You can use Agent Instincts with existing Skill systems. Instincts do not replace Skills; they add guardrails around them.

## Is this a runtime?

No. This repository defines the standard. It does not provide a runtime, CLI, or executable code.

Future projects MAY build runtimes, CLIs, plugins, and validators on top of this specification.

## Why YAML?

YAML is portable, human-readable, and implementation-neutral. It can be parsed by virtually any language or agent framework without adding dependencies or build steps.

## Can instincts call tools?

No. Instincts are specifications, not code. They describe judgment rules. A runtime MAY interpret those rules and decide to invoke tools, but the instinct file itself does not call tools.

## Can an instinct block an action?

Yes. Intervention rules describe actions that MUST be blocked, altered, or require extra steps. A runtime implementing the standard MUST enforce these rules.

## What is the difference between an instinct and a policy?

An instinct is a YAML file with a defined schema, event system, risk model, and output contract. A policy is a broader organizational rule that may span multiple systems. Instincts are one way to express policy for agents.

## What is the difference between an instinct and a workflow?

A workflow describes **steps to execute**. An instinct describes **when to stop, verify, or escalate** during any step. Workflows are procedural; instincts are guardrails.

## Can projects define custom instincts?

Yes. Projects MUST use a custom namespace (not `core`) and MAY extend core instincts.

## Can instincts extend other instincts?

Yes. Custom instincts MAY list parent instincts in the `extends` field. They inherit parent rules and MAY add new ones. They MUST NOT silently weaken parents.

## Can instincts be weakened?

Only with explicit documentation.

- Overrides MAY strengthen instincts by default.
- Weakening a safety instinct requires `weakening_allowed: true` and a written `weakening_reason`.
- Weakening without explicit opt-in is FORBIDDEN.

## How do agents know to read this?

Agents MUST read `AGENTS.md` to understand repository conventions. Agent frameworks and runtimes that support Agent Instincts SHOULD load `.instincts/` at initialization and evaluate events at the defined lifecycle hooks.

## Why AGENTS.md?

`AGENTS.md` is the canonical entry point for agents working in this repository. It encodes the YAML-only constraint, reading order, operating rules, and definition of done. Agents SHOULD read it before editing anything.

## Can I adopt this without a runtime?

Yes. Adoption can be documentation-only. Copy `AGENTS.md`, `standard.yaml`, and selected instincts into your repository. Tell agents to read and follow them. No runtime, CLI, or package is required.

## What is the smallest useful setup?

The minimal setup is:

- `AGENTS.md`
- `standard.yaml`
- `.instincts/proof-first.instinct.yaml`
- `.instincts/repo-safety.instinct.yaml`
- `profiles/strict.profile.yaml`

This blocks false success claims and unsafe repo changes. See `adoption/minimal-template/` for a copyable template.

## Should every repo copy every instinct?

No. Start with `proof-first` and `repo-safety`. Add `anti-slop` if agents produce generic output. Add `product-taste` if the repo is product-facing. Add `user-intent` if agents often misunderstand the maintainer. Do not over-adopt.

## What conformance level should I claim?

Claim only what you can verify:

- Level 0 if YAML parses.
- Level 1 if files match the schema.
- Level 2 if registry entries exist.
- Level 3 if profiles reference the instincts.
- Level 4 only if a runtime evaluates events and passes conformance fixtures.

Never claim runtime compatibility without a runtime.

## Can I use this with Claude, ChatGPT, Cursor, or other agents?

Yes. Agent Instincts is implementation-neutral. Any agent that can read YAML and Markdown can follow the instructions in `AGENTS.md` and the instinct files. No special integration is required.
