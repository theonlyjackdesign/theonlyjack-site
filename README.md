# theonlyjack.com — standalone copy

A self-contained copy of the Adobe Portfolio site, captured 2026-11-29.
Everything (pages, images, GIFs, CSS, the two Adobe-hosted videos) is inside this folder,
so it keeps working after the Adobe Creative Cloud subscription ends.

## Preview on your Mac
Double-click index.html. (Vimeo/YouTube/Google Maps embeds need an internet connection.)
For an exact "real server" preview: open Terminal in this folder and run
    python3 -m http.server 8000
then visit http://localhost:8000

## What changed vs. the Adobe version
- Adobe Fonts (Typekit) stop working when you unsubscribe, so the font is swapped
  for Figtree (free, Google Fonts) — the closest free match to the original geometric sans.
  To use a different font, search the CSS files in assets/css for 'Figtree'.
- Adobe's tracking/analytics scripts are removed. assets/js/site.js replaces Adobe's
  script for the two things this site uses: the mobile menu, and the image grids that
  re-arrange their rows as the window resizes (same breakpoints and row-balancing rules
  as Adobe's). The original site has its image lightbox switched off, so the copy has none.
- assets/css/fixes.css keeps single images in proportion at every width.
- The two videos on drought-now-showing.html were hosted by Adobe; they are now
  local MP4s in assets/video/.
- netflix.html is the full Netflix project. It was password-protected on Adobe; in this
  copy it is public (no password).
- Page URLs are kept: /netflix is served by netflix.html on Netlify, Cloudflare Pages
  and GitHub Pages, so old links keep working.

## Heads-up for Cloudflare Pages
Cloudflare Pages rejects files over 25 MiB. One GIF on aiphoto.html is ~30 MB:
  assets/img/659a2e3c-baa1-4f2c-965d-a45b6fff6db7_rw_1920.gif
Convert it to MP4 (much smaller) or re-export the GIF smaller before uploading there.
Netlify and GitHub Pages accept it as-is.

## Editing
Each page is a plain .html file. Images live in assets/img (named by their Adobe ID).
Replace an image by keeping the filename, or edit the <img src="..."> in the page.
