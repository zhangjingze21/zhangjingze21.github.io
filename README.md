# Personal academic homepage

A single-page academic homepage for Jingze Zhang, with a cat avatar, biography, contact links, publications and preprints. Updates is hidden by default. The CV entry is hidden until a file is supplied.

## Preview

From this directory, use a server with byte-range support for seeking in the video:

```sh
http-server . -a 127.0.0.1 -p 8000 -c-1 --no-dotfiles -d false
```

Open http://127.0.0.1:8000/#preprints in a browser. For a basic preview without `http-server`, run `python3 -m http.server 8000 --bind 127.0.0.1` or open `index.html` directly.

## Publish at zhangjingze21.github.io

1. In the `zhangjingze21` GitHub account, create a public repository named exactly `zhangjingze21.github.io`, or use that repository if it already exists.
2. Upload this directory's website files to the repository root: `index.html`, `styles.css`, `content.js`, `site.js`, `.nojekyll`, and `assets/`. Do not upload the enclosing `website/` directory or the ZIP file itself. The local preview screenshots and synced `sources/` files are not needed.
3. In the repository's **Settings → Pages**, choose **Deploy from a branch**, then select **main** and **/(root)** and click **Save**.
4. After the deployment finishes, visit https://zhangjingze21.github.io/. GitHub notes that publishing can take up to 10 minutes.

The `.nojekyll` file tells GitHub Pages to serve these static files without Jekyll processing. Future commits to the publishing branch will update the site. No custom domain or server is required for this address.

See [GitHub's setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site) and [publishing source settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Add your content

Edit `content.js` to update the name, Chinese name, biography, profile links, publications, preprints, and updates. Put your portrait and paper figures in `assets/`, then reference their relative paths.

The WeChat entry opens `assets/wechat-qr.png` in a dialog. This image encodes only the scanned WeChat link. Keep the full contact card outside the repository and verify the new code against the original after any change.

The tab icons, Apple touch icon, and Open Graph and X card metadata are in `index.html`. The 1200 × 630 share image is `assets/social.png`. Update the absolute URLs there if the site moves.

Each paper can include a `bibtex` string. The BibTeX button copies it directly and falls back to selectable text when clipboard access is unavailable.

Put accepted conference or journal papers in `publications` and preprints in `preprints`. Move a paper into `publications` and update its venue when accepted. Both sections use the same paper layout; an empty section and its navigation entry are hidden automatically.

Biography paragraphs may be plain strings or arrays of text segments. Add `url` for an inline link or `strong: true` for emphasis. Your name is automatically emphasized in each paper's author list. Set `equalContribution: true` for papers using an asterisk to indicate equal contribution.

Set `showUpdates` to `true` to display both the Updates section and its navigation entry. The update entries are preserved while hidden.

For each real paper, set `placeholder` to `false`, replace the illustration, and add links like:

```js
links: [
  { label: "Paper", url: "https://..." },
  { label: "Project", url: "https://..." },
  { label: "Code", url: "https://..." }
]
```

Each entry may also have a `url` to make the title a link. Set `hidden: true` on a profile link to hide it; remove that flag when the link is ready. Other profile links without a URL appear as plain text. Paper links without a URL are omitted. Replace all visible placeholders before publishing.

## Publication sources

- [SteerWBC](https://steerwbc.github.io/) — [arXiv preprint, 2026](https://arxiv.org/abs/2612.40660). [Live demo](https://steerwbc.github.io/#live).
- [SoccerBot](https://soccerbot-humanoid.github.io/) — [Playing Soccer Like Humans Do](https://arxiv.org/abs/2611.06564), CoRL 2026.
- [BeyondContact](https://daydreamer-f.github.io/BeyondContact/) — [arXiv preprint, 2026](https://arxiv.org/abs/2612.08389). Zhenyu Wei and Jingze Zhang contributed equally.
- [LARA](https://lmy1001.github.io/ICML26_LARA/) — [ICML 2026 proceedings](https://proceedings.mlr.press/v306/liu26bl.html).
- [Spatial-Temporal Multi-Scale Quantization](https://sites.google.com/view/msquantizer) — arXiv preprint, 2025; Zan Wang and Jingze Zhang contributed equally.
- [Move as You Say, Interact as You Can](https://afford-motion.github.io/) — CVPR 2024, Highlight.

Each paper's `imageSource` records where its local figure came from. Set `imageSize` to the original pixel width and height to reserve the correct space while loading. Images retain their aspect ratio. Click a figure to enlarge it, then click again to zoom into a detail. Escape closes the viewer.

SteerWBC uses the [project cover](https://steerwbc.github.io/media/posters/demo-full.jpg) and the [real-time recording](https://steerwbc.github.io/media/videos/16_steerwbc_1x.mp4). Its muted 6× preview holds the final frame for two seconds and pauses off screen. The full recording loads only on click. Visitors who prefer reduced motion or data savings see a still image until they choose to play. Set `featured` on a paper to emphasize its title, or `highlight` on a link to emphasize a demo.

The project uses local HTML, CSS, JavaScript, and image assets, with no build step or external font, analytics, or package dependency. The sibling `sources/` directory is synced reference material and is not part of this website.
