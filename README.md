# Israel Car Market

A dashboard of new vehicles offered for sale in Israel by official manufacturers and distributors:
manufacturers, models, trims, specifications and ILS prices, with price-change tracking and data-collection monitoring.

Built with React 19, TypeScript (strict), Vite, Tailwind CSS v4, React Router and Lucide icons.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint
```

The app runs on **illustrative mock data** by default. None of the prices or specifications are verified real-world
information. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the architecture, the data model, the expected backend API,
and how to switch to a real backend (`VITE_DATA_SOURCE=api`).
