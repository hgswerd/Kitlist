# KitList

Airsoft builds sorted by gun: search a model, compare finished builds, watch each one come apart with a price on every part, and get the exact store link for every piece.

Static site: `index.html` plus the `.webp` part images. No build step; Netlify serves this folder as-is.

## Accounts, My Arsenal and the Workbench

- `accounts.js` + `auth.js`: sign-in window. Uses Netlify Identity (turn it on in Netlify: Project > Identity, then add Google under Registration > External providers). `auth.js` is `dev/auth.src.js` bundled with esbuild.
- `netlify/functions/arsenal.mjs`: each person's saved guns, kept in Netlify Blobs. Built from `dev/arsenal.src.mjs`.
- My Arsenal = guns people own. Submitting the community form files the gun there with a `ref`. When you approve a build, put that `ref` on it in `community.js` and their arsenal shows "In the community".
- Workbench = builds just for fun from the site's parts. Private, never in the community.
- `builder.js`: which parts fit which gun, and how the pictures stack. `arsenal.js`: the My Arsenal and Workbench pages.
