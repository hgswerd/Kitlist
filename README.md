# KitList

Airsoft builds sorted by gun: search a model, compare finished builds, watch each one come apart with a price on every part, and get the exact store link for every piece.

Static site: `index.html` plus the `.webp` part images. No build step; Netlify serves this folder as-is.

## Accounts, My Arsenal and the Workbench

- `accounts.js` + `auth.js`: sign-in window. Uses Netlify Identity (turn it on in Netlify: Project > Identity, then add Google under Registration > External providers). `auth.js` is `dev/auth.src.js` bundled with esbuild.
- `netlify/functions/arsenal.mjs`: each person's saved guns, kept in Netlify Blobs. Built from `dev/arsenal.src.mjs`.
- My Arsenal = guns people own. Submitting the community form files the gun there with a `ref`. When you approve a build, put that `ref` on it in `community.js` and their arsenal shows "In the community".
- Workbench = idea builds from the site's parts. Private, unless the person taps "Share as a concept".
- Every card is labelled "Real build" (a gun someone owns, `comm.real:true`) or "Concept" (everything else, including our own builds). `#gun-<id>` shows both for one gun.
- Shared concepts arrive through the same `build-submit` form with `kind` = `concept`, no photo, and the picks in `code`. After review, add them to `concepts.js`.
- Real builds also send `status` (Completed / In progress) and `next`. For one in progress, put `prog:true` and `next:"..."` in `comm`.
- `builder.js`: which parts fit which gun, and how the pictures stack. `arsenal.js`: the My Arsenal and Workbench pages.
