# College Market

A marketplace for verified college students. Any college can join: a post belongs to the college of the seller's verified email, so `johndo@my.ccri.edu` posts to CCRI.

**Live preview:** https://echmascript.github.io/college-market/

## Status

The home page design is done, using sample listings. Search, categories, filters, sorting and saving work in the browser. Accounts, listing pages, selling, messaging and ratings are not built yet.

## Structure

- `frontend/`: Expo, React Native and TypeScript. One codebase for the website and, later, the iOS and Android apps.
- `backend/`: planned, in Python.

Useful starting points in `frontend/src`:

- `app/index.tsx`: the home page
- `data/types.ts`: the shapes of schools, sellers and listings
- `lib/schools.ts`: matches a student email to a college
- `data/sample.ts` and `data/schools.ts`: sample content, to be replaced by the API
- `theme.ts`: colors, fonts and breakpoints

## Run it

```bash
cd frontend
npm install
npm run web
```

Every push to `main` type-checks, builds and publishes the site to GitHub Pages.
