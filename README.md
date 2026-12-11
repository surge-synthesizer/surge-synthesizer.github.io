# surge-synthesizer.github.io

Surge XT's website has moved to **[surge-synth-team.org](https://surge-synth-team.org/surge-xt/)**,
alongside the rest of the Surge Synth Team's work. Its source is
[surge-synthesizer/surge-synth-team.org](https://github.com/surge-synthesizer/surge-synth-team.org).

This repository now only redirects. Every URL the old site served forwards to its new home, so
links from forums, articles and every Surge release ever shipped keep working: Surge's in-app help
opens `/manual-xt/#anchor` and `/manual/#anchor`, and the manuals over there resolve each anchor to
the page that holds it today.

The map is in [`build.mjs`](build.mjs). `node build.mjs` writes the redirects and the files in
`public/` to `dist/`, which the workflow publishes to GitHub Pages.

**Do not delete or rename this repository.** Surge's *Download Additional Content* menu item, in
every version since 1.6, opens this repository's [wiki](https://github.com/surge-synthesizer/surge-synthesizer.github.io/wiki).
