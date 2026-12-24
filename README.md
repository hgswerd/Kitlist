# KitList

Airsoft builds sorted by gun: search a model, compare finished builds, watch each one come apart with a price on every part, and get the exact store link for every piece.

Static site: `index.html` plus the `.webp` part images. No build step; Netlify serves this folder as-is.

## Accounts, arsenal and builder

- `accounts.js` + `auth.js`: sign-in window. Uses Netlify Identity (turn it on in Netlify: Project > Identity, then add Google under Registration > External providers). `auth.js` is `dev/auth.src.js` bundled with esbuild.
- `netlify/functions/arsenal.mjs`: each person's private saved guns, kept in Netlify Blobs. Built from `dev/arsenal.src.mjs`.
- `builder.js`: which parts fit which gun, and how the pictures stack. `arsenal.js`: the arsenal and builder pages.
