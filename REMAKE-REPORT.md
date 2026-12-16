# Remake report: crosswalk.cl/en → loyartis-website

**Status: REMAKE COMPLETE** (2026-12-16)

## What "remake" meant here

The target repo (github.com/sp9876123/loyartis-website) was empty. The site was rebuilt from scratch for Loyartis, following crosswalk.cl/en's **structure, layout system and interaction style**, while keeping **Loyartis's own brand and copy**. No Crosswalk text, imagery, logo or illustrations were copied; all line-art SVGs are original.

## Structure mapping

| crosswalk.cl/en | loyartis-website |
| --- | --- |
| Fixed header: logo, language switch, dark "Contact" pill | Fixed header: Loyartis dot logo, section links, "Contact" pill; switches to light-on-dark over dark sections |
| Full-height coloured hero with animated line-art machine, huge light headline bottom-left, short lead bottom-right | Deep-red hero, original animated "loyalty loop" line art, "Insight. Execution. Devotion." |
| Intro paragraph | Mission statement from loyartis.com |
| "Our Practical Approach" split header + 3 numbered cards with tab titles and line icons | "Art & Science of Loyalty" + Insight 01 / Execution 02 / Devotion 03 cards with original icons |
| Large quote break | Dark band with Loyartis's own "idea we want to share" |
| "Expertise / Services", 7 numbered services | "What We Do", 4 numbered services in an accordion |
| — | Industries strip (consumer goods, retail, mobility, travel, banking, telecom) |
| "Interdisciplinary by Design" team grid | "Experience that Delivers": Marcin Sobek profile, portrait, stats, LinkedIn |
| Dark "Responsible Innovation" principles 01–04 | Dark "Built on Devotion" principles 01–04 |
| "Let's Talk" + email | Giant "Let's Talk" + info@loyartis.com pill + LinkedIn |
| Vertical hairline column guides throughout | Same 12-column guide system (4 columns on mobile) |

## Design system

- Palette: paper `#ecebe6`, ink `#1f1d1b`, Loyartis red `#c4141f`, deep red `#7a1219`, grey `#a7a7a7`, taken from the Loyartis logo instead of Crosswalk's green
- Type: Inter Tight, used in place of Crosswalk's licensed PP Neue Montreal
- Motion: scroll reveals, SVG line-draw, slow rotation and blink on illustrations, count-up stats; all off under `prefers-reduced-motion`

## Content sources

All copy comes from loyartis.com (home page) and has been lightly edited. The loyartis.com `/projects` page held only website-builder placeholder text, so it was left out. The logo and founder portrait were downloaded from loyartis.com into `assets/`.

## Verification

Checked in a browser at 1440×900 and 375×812:

- [x] All sections render; fonts load; images load
- [x] Header changes colour over dark sections (checked through its class state)
- [x] Services accordion opens and closes; the first item opens by default
- [x] Stats count up to 20 / 40+ / 6
- [x] No horizontal overflow on mobile (scrollWidth = 375)
- [x] Principle titles align across columns

## Not done / next steps

- **Not pushed to GitHub:** git is not installed on this machine, so the files exist only locally in `loyartis-website/`. To publish them, install Git and run `git init`, `git add .`, `git commit`, `git remote add origin https://github.com/sp9876123/loyartis-website.git` and `git push -u origin main`, or upload the files through GitHub's web UI.
- Optional: a Polish version (Crosswalk offers Eng/Esp), a real projects/case-studies section once there is content for it, and the custom domain on GitHub Pages.
