# LANÝŽE NA VODÍTKU

hi

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://lanyzenavoditku.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/596adac9-1110-5d6e-92a3-0de879bc1a03).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Standalone static FTP hosting

```sh
npm ci
npm run build
```

Upload the **contents** of `.output/public/` to the hosting account's web root, including hidden files and the generated asset directories. Do not upload `.output/server/`; no Node.js server or server functions are needed to serve these pages.

The build prerenders `/`, `/about`, `/services`, `/gallery`, and `/contact` into HTML, with each inner page at `<page>/index.html`. The host must serve directory `index.html` files, as standard Apache/nginx FTP hosts do. Deploy at the domain root, not a subfolder. No SPA fallback rewrite is required. Check both direct visits and refreshes on the inner pages after upload.

Contact submissions go directly from the browser to the existing Lovable Cloud database using the public client configuration embedded during the build. Internet access to Lovable Cloud is still required; hosting only the static files does not copy the database. Existing insert-only access rules protect saved submissions from public reads.

The former Gmail notification ran in a server function and is no longer sent. Submissions are saved in Lovable Cloud, but automatic email notifications would require a separately hosted notification service. Photos/videos continue to load from their existing hosted asset URLs, and fonts from Google Fonts.
