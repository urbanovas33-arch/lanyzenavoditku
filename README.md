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

The former Gmail notification ran in a server function and is no longer sent. Submissions are saved in Lovable Cloud, but automatic email notifications would require a separately hosted notification service. Photos use local `/images/photo*.jpg` files included in the static export. Videos still load from their existing hosted asset URLs, and fonts from Google Fonts.


## Local image filenames

These files live in `public/images/` and are included at `images/` in the exported website.

| Local path | Original photo |
| --- | --- |
| `/images/photo1.jpg` | petra-hubert-forest.jpg |
| `/images/photo2.jpg` | puppy-classes.jpeg |
| `/images/photo3.jpg` | pernamentka.jpeg |
| `/images/photo4.jpg` | truffle-training-2.jpeg |
| `/images/photo5.jpg` | vanocni-akce.jpeg |
| `/images/photo6.jpg` | hubert-hledani.jpeg |
| `/images/photo7.jpg` | petra-hubert-club-italiano.jpeg |
| `/images/photo8.jpg` | petra-hubert-forest-training.jpg |
| `/images/photo9.jpg` | nejlepsi-pracovni-pes-lgr-2025.jpeg |
| `/images/photo10.jpg` | gallery-poster.jpeg |
| `/images/photo11.jpg` | gallery-hubert-suit.jpeg |
| `/images/photo12.jpg` | gallery-stand.jpeg |
| `/images/photo13.jpg` | hubert-stud-dog.jpeg |
| `/images/photo14.jpg` | poharek-podium |
| `/images/photo15.jpg` | poharek-vitezove |
| `/images/photo16.jpg` | poharek-vyhlaseni |
| `/images/photo17.jpg` | poharek-diplom |
| `/images/photo18.jpg` | poharek-oceni |
| `/images/photo19.jpg` | poharek-skupina |
| `/images/photo20.jpg` | poharek-tasky |
| `/images/photo21.jpg` | poharek-les-1 |
| `/images/photo22.jpg` | poharek-les-2 |
