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

- Keep the original trekking photo collection in the service-specific TrekkingGallery, separate from newly supplied hero slides, to prevent unintended cross-section photo reuse.
- Use ServiceGallery for service photo playback and controls, keeping service-specific photo collections separate so automatic navigation stays consistent.
- Display client logos inside fixed-height, vertically centered strip slots; size the images independently of slot spacing to preserve consistent alignment.
- Serve site imagery from `public/assets` with absolute `/assets/...` URLs instead of CDN pointer imports, so the same build works on Netlify and other static hosts.
