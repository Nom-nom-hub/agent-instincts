# Release Process

## Before Release

- [ ] All YAML files parse without errors.
- [ ] All docs are up to date.
- [ ] `CHANGELOG.md` is updated.
- [ ] `standard.yaml` metadata is current.
- [ ] Registry entries point to existing files.
- [ ] Conformance fixtures are complete and valid.
- [ ] Adoption kit files are consistent with the current standard.

## Version Bump Rules

Follow `docs/versioning.md`:

- **Patch**: Documentation corrections, typo fixes, non-breaking examples.
- **Minor**: New optional fields, new examples, new profiles, new registry entries.
- **Major**: Required field changes, incompatible schema changes, event taxonomy changes, breaking behavior changes.

## Required Checks

- YAML syntax validation on all `.yaml` and `.yml` files.
- Manual schema conformance review against `schemas/instinct.schema.yaml`.
- Manual registry validation: all paths exist, all IDs are valid.
- Manual profile validation: all references resolve.
- Manual conformance fixture review: all cases match current expected behavior.

## Documentation Checks

- `README.md` reflects current status and adoption kit.
- `SPEC.md` matches current schema and behavior.
- `AGENTS.md` matches current reading order and operating rules.
- `docs/` guides are consistent with each other.
- `adoption/` templates are consistent with core files.
- `CHANGELOG.md` is complete.

## YAML Syntax Checks

Run a YAML parser against all files:

```
python3 -c "import yaml, glob; [yaml.safe_load(open(f)) for f in glob.glob('**/*.yaml', recursive=True)]"
```

This proves parseability only. It does **not** prove schema conformance.

## Schema Conformance Checks

Schema conformance must not be claimed unless actual schema validation is performed against `schemas/instinct.schema.yaml` using a JSON Schema validator.

If no validator is run, report:

```
Schema conformance validation: documented/manual unless a real schema validator is used
```

## Conformance Fixture Checks

- All fixture files in `conformance/cases/` are listed in `conformance/index.yaml`.
- All fixture paths point to existing files.
- All fixtures use fully qualified instinct IDs.
- All fixtures have required sections: `id`, `title`, `spec_version`, `conformance_level`, `input`, `expected`, `rationale`.

## Changelog Update

Update `CHANGELOG.md` with:

- Version number.
- Release date.
- Added, changed, deprecated, removed, and fixed sections.
- Any breaking changes highlighted.

## Release Notes

Release notes should include:

- Summary of changes.
- Migration guidance for breaking changes.
- Conformance level changes if any.
- Adoption kit updates if any.
- Known limitations.
