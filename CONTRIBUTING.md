# Contributing to Ajker Bazar

Thanks for your interest in helping. Bug reports, ideas, documentation and code are all welcome.

## Before you start

- Look through the [open issues](https://github.com/rajviahmedtamim/ajker-bazar/issues). Ones labelled `good first issue` are a good place to begin.
- Comment on an issue before you work on it, so two people don't do the same thing.
- For a larger change, open an issue to discuss it first.

## Make a change

1. Fork the repository and clone your fork.
2. Install the dependencies with `npm ci`. Please use npm, not Yarn or pnpm, so there is only one lock file.
3. Create a branch, for example `git checkout -b add-contact-page`.
4. Start the app with `npm run dev` and make your change.
5. Check that both of these pass:

   ```bash
   npm run lint
   npm run build
   ```

6. Push your branch and open a pull request against `main`.

## Pull requests

- Keep each pull request to one change.
- Explain what changed and why, and link the issue.
- Add a screenshot for visual changes.
- Never commit passwords, API keys or `.env` files.

## License

By contributing, you agree that your contributions are licensed under the [MIT License](LICENSE).
