<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Explicitly prerender every public content route with automatic discovery disabled; the public output must run without a server on root-directory FTP hosting.
- Preserve trailing slashes in the shared router so directory-index prerender requests render without redirects; hosted prerendering does not follow redirects.
- Run the static export after Vite completes and copy the finalized client output to `.output/public`, verifying all HTML pages first; Nitro may copy assets before TanStack finishes prerendering.
- Submit contact requests through the browser's generated Cloud client, with shared input validation and no server-function dependency; static hosting cannot execute application server functions.

- Serve displayed photos from `public/images/` using root-relative `/images/` paths so the FTP export contains the photos without a CDN dependency; retain existing asset pointers as source archives.
