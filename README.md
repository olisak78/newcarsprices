# Israel Car Market

A dashboard of new vehicles offered for sale in Israel by official manufacturers and distributors:
manufacturers, models, trims, specifications and ILS prices, with price-change tracking and data-collection monitoring.

Built with React 19, TypeScript (strict), Vite, Tailwind CSS v4, React Router and Lucide icons.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build
npm run lint
npm run collect:all     # refresh real data (Mazda, Toyota, Hyundai) from the official sites
```

Real data is being rolled out one manufacturer at a time. **Mazda**, **Toyota** and **Hyundai** show real data collected from their official Israeli sites.
All other manufacturers show **illustrative mock data**, which is not verified real-world information. Every
manufacturer and model is labelled with where its data comes from. See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the architecture, the data model, the expected backend API,
and how to switch to a real backend (`VITE_DATA_SOURCE=api`).
