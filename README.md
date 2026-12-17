# Ajker Bazar

Ajker Bazar ("today's market") is a web app for tracking the daily prices of essential goods in Bangladesh, such as rice, onions, oil and vegetables. The goal is to help people compare prices across markets and avoid overpaying.

## Status

Early development. The home page layout is in place, but it shows placeholder companies and prices. There is no backend or real price data yet, so there is plenty of room to contribute.

## Planned features

- Daily prices for essential items
- Price history and trends
- Market and shop pages
- Search and filters by category and location
- Price reports from users, and price alerts
- Bengali and English

See the [product requirements](docs/Ajker-Bazar-PRD.md) and the [feature list](docs/Ajker-Bazar-Requirements.md) for details.

## Tech stack

Next.js 14 (App Router), React 18, TypeScript, Tailwind CSS and shadcn/ui.

## Run it locally

You need Node.js 18.17 or later, and npm.

```bash
git clone https://github.com/rajviahmedtamim/ajker-bazar.git
cd ajker-bazar
npm ci
npm run dev
```

Then open http://localhost:3000.

## Project structure

| Path | Contents |
|---|---|
| `app/` | Pages, layout and global styles |
| `components/common/` | Header and footer |
| `components/landing/` | Home page sections |
| `components/ui/` | shadcn/ui components |
| `docs/` | Product requirements |

## Contributing

Contributions are welcome. Read [CONTRIBUTING.md](CONTRIBUTING.md) to get started, or pick an [open issue](https://github.com/rajviahmedtamim/ajker-bazar/issues).

## License

[MIT](LICENSE)
