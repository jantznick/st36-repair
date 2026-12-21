# Watch Workbench Guide

An offline, step-by-step guide to taking apart, cleaning, oiling and rebuilding mechanical watches.

**To use it:** download the repo and open `index.html` in a browser. There is nothing to install. The guide works offline, apart from links to shops and reference sites.

## What's inside

| Guide | Based on |
| --- | --- |
| Seagull ST3620 (ST36) | A full guide with photos. Best one to learn on. |
| Seiko NH35 and NH36 | The maker's technical guide |
| Gold skeleton "2004" | The general method, plus seller figures and photos. No manual was found. |
| Any mechanical watch | The general method. Use it for broken or unknown watches. |

Every guide shares the Fault finding, Using a parts diagram, Parts & manuals and Tools & supplies pages. **Case, dial, hands & band** covers everything outside the movement: what each part is, what to measure and where to buy it.

Your progress, notes and photos are saved in your browser, separately for each watch. They aren't part of this repo, and clearing your browser's site data deletes them.

## Guides for doing more

- **[Working from a parts diagram](docs/working-from-a-parts-diagram.md)**: how to service a watch when all you have is an exploded drawing.
- **[Turning a manual into a guide](docs/adding-a-watch.md)**: how to add a new watch to this repo.

## How the repo is laid out

| Path | What it holds |
| --- | --- |
| `index.html` | The page, and the list of scripts it loads |
| `js/data.js` | ST3620 content, plus the terms and supplies every watch shares |
| `js/nh35-36.js`, `js/skeleton-2004.js` | Content for those watches |
| `js/generic.js` | The general guide, and the shared diagrams |
| `js/faults.js`, `js/manuals.js`, `js/diagram-guide.js` | The Fault finding, Parts & manuals and Using a parts diagram pages |
| `js/whole-watch.js` | The case, dial, hands and band page |
| `js/movements.js` | The list of watches in the menu |
| `js/app.js` | How the pages work. You don't need to change it to add a watch. |
| `imgs/` | Photos and diagrams |
| `templates/new-watch.js` | A starter file for a new watch |
| `tools/check-guides.js` | Finds mistakes in the guide content |

After changing any content, run this from the repo folder. It needs [Node.js](https://nodejs.org/).

```bash
node tools/check-guides.js
```

## Good to know

The NH35, NH36 and "2004" steps haven't been tried on a real movement yet. If your watch and the guide disagree, trust the watch and your photos.
