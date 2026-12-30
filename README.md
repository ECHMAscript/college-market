# College Market

A marketplace for verified college students. Each campus gets its own page where students can buy, sell and find roommates.

**Live preview:** https://echmascript.github.io/college-market/

## Status

The home page design is done, using sample listings. Search, categories, filters, sorting and saving work in the browser. Accounts, listing pages, selling, messaging and ratings are not built yet.

## Structure

- `frontend/`: Expo, React Native and TypeScript. One codebase for the website and, later, the iOS and Android apps.
- `backend/`: planned, in Python.

Useful starting points in `frontend/src`:

- `app/index.tsx`: the home page
- `data/types.ts`: the shapes of schools, sellers and listings
- `data/sample.ts`: sample content, to be replaced by the API
- `theme.ts`: colors, fonts and breakpoints

## Run it

```bash
cd frontend
npm install
npm run web
```

Every push to `main` type-checks, builds and publishes the site to GitHub Pages.
