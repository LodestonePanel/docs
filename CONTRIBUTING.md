# Contributing to Lodestone Documentation

Thank you for your interest in improving the Lodestone documentation! Contributions are welcome from everyone.

## How to Contribute

1. **Fork** the repository and create a new branch from `main`.
2. **Make your changes** to the documentation files in `src/content/docs/`.
3. **Test locally** by running `pnpm dev` and verifying your changes render correctly.
4. **Build** the site with `pnpm build` to ensure there are no errors.
5. **Commit** your changes with a clear, descriptive message.
6. **Open a pull request** against the `main` branch.

## Documentation Conventions

- All documentation pages are written in **Markdown (`.md`)** or **MDX (`.mdx`)** and stored in `src/content/docs/`.
- Follow the existing frontmatter format: include `title` and `description` on every page.
- Use Starlight components (`<Card>`, `<CardGrid>`, `<Aside>`, `<Badge>`) consistently with existing pages.
- Keep language clear, concise, and beginner-friendly.
- Link to related pages within the documentation where helpful.

## Reporting Issues

If you find a problem with the documentation, open an issue in the [Lodestone docs repository](https://github.com/LodestonePanel/docs/issues). Include:

- A clear description of the issue.
- The page(s) affected.
- Suggested changes, if you have any.

## Code of Conduct

This project adheres to a [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## License

This documentation is dedicated to the public domain under [CC0 1.0 Universal](LICENSE). By contributing, you agree that your contributions will be released under CC0 1.0.

The Lodestone application itself is licensed under the [Apache License 2.0](https://github.com/LodestonePanel/lodestone/blob/main/LICENSE).