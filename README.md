# Lodestone Documentation

The official documentation for [Lodestone](https://github.com/LodestonePanel/lodestone), an open-source server management panel.

This documentation is built with [Astro](https://astro.build/) and [Starlight](https://starlight.astro.build/).

## Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) (20.9 or newer)
- [pnpm](https://pnpm.io/)

### Installation

Clone the repository and install its dependencies:

```bash
git clone https://github.com/LodestonePanel/docs.git
cd docs
pnpm install
```

### Development

Start the local development server:

```bash
pnpm dev
```

The documentation site will be available at [http://localhost:4321](http://localhost:4321).

Changes to documentation files are reflected automatically while the development server is running.

## Project Structure

```text
.
├── public/                 # Static assets
├── src/
│   ├── assets/             # Images and other imported assets
│   ├── content/
│   │   └── docs/           # Documentation pages
│   └── content.config.ts   # Content collection configuration
├── astro.config.mjs        # Astro and Starlight configuration
├── package.json
└── pnpm-lock.yaml
```

Documentation pages are written in Markdown (`.md`) or MDX (`.mdx`) and stored in `src/content/docs/`.

Their URLs are determined by their paths relative to that directory. For example:

```text
src/content/docs/guides/setup/installation.mdx
```

becomes:

```text
/guides/setup/installation/
```

## Available Commands

Run these commands from the repository root:

| Command | Description |
| --- | --- |
| `pnpm install` | Install project dependencies |
| `pnpm dev` | Start the local development server |
| `pnpm build` | Build the production documentation site |
| `pnpm preview` | Preview the production build locally |
| `pnpm astro ...` | Run Astro CLI commands |
| `pnpm astro -- --help` | Display Astro CLI help |

The production build is generated in `dist/`.

## Contributing

Contributions to the documentation are welcome.

Before submitting changes:

1. Make sure the documentation is accurate and up to date.
2. Follow the existing Markdown and MDX conventions.
3. Test your changes locally with `pnpm dev`.
4. Verify that the production build succeeds with `pnpm build`.

For changes to Lodestone itself, visit the [main repository](https://github.com/LodestonePanel/lodestone).

## Useful Links

- [Lodestone Repository](https://github.com/LodestonePanel/lodestone)
- [Documentation Repository](https://github.com/LodestonePanel/docs)
- [Astro Documentation](https://docs.astro.build/)
- [Starlight Documentation](https://starlight.astro.build/)
- [Astro Discord](https://astro.build/chat/)

---

Licensed under the [Apache License 2.0](LICENSE).
