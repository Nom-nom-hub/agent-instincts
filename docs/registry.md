# Instinct Registry

The registry is a YAML catalog of available instincts. It functions like an app store for judgment rules without requiring a backend.

## Catalog Format

`registry/catalog.yaml` lists every instinct known to the project.

```yaml
catalog:
  schema_version: "0.1.0"
  updated_at: "2026-07-02"

  instincts:
    - id: core/proof-first
      namespace: core
      name: proof-first
      version: "0.1.0"
      path: ../.instincts/proof-first.instinct.yaml
      category: validation
      stability: stable
      description: Requires proof before claims, releases, and marketing.
```

## Fields

- `schema_version`: Version of the catalog format.
- `updated_at`: ISO date of last catalog update.
- `id`: Fully qualified instinct identifier.
- `namespace`: Owner namespace.
- `version`: Instinct definition version.
- `path`: Relative path to the instinct file.
- `category`: Logical grouping.
- `stability`: Lifecycle stage (`experimental`, `draft`, `stable`, `deprecated`).
- `description`: One-line summary.

## Adding a New Instinct to the Catalog

1. Place the instinct file in `.instincts/` or a custom namespaced directory.
2. Add an entry to `registry/catalog.yaml`.
3. Set `stability` to `experimental` until validated.
4. Update `updated_at` to today's date.

## Consuming the Catalog

A runtime may:
- Load all instincts listed in the catalog.
- Filter by `category`, `stability`, or `namespace`.
- Validate that every active profile references a catalog entry.
- Report missing or deprecated instincts to the user.

This format is implementation-neutral. Any language can read it.
