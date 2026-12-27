# MyReads

A bookshelf app for tracking the books you are reading, want to read and have read. Built with React, React Router and Vite, from the starter template of Udacity's React Fundamentals course.

**Live site:** https://kabeerchaturvedi.com/My-Reads/

## Features

- See your books grouped by shelf.
- Move a book to another shelf, or remove it.
- Search for books and add them to a shelf.

Books come from Udacity's course API, so the app depends on that service. It only answers the search terms listed in [SEARCH_TERMS.md](SEARCH_TERMS.md). Your shelves are tied to a random token kept in your browser, so another browser starts with its own shelves.

## Run it locally

You need Node.js 22.22.2 or later.

```bash
npm install
npm start
```

It opens at http://localhost:3000. `npm test` runs the tests, and `npm run build` writes the production files to `build`.

If you rename the repository, change `base` in `vite.config.mjs`. The router reads its base path from it.

## Deployment

Every push to `master` builds the site and publishes it to GitHub Pages through [`deploy.yml`](.github/workflows/deploy.yml). The repository's Pages source must be set to **GitHub Actions**.
