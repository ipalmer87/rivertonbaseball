# Riverton Baseball on WordPress

The React site rebuilt as a WordPress block theme plus a small plugin, so board members can edit the site in the WordPress editor. The React site in `src/` keeps running on the test domain until the switch.

- `riverton/`: the theme (look, page templates, header, footer, light/dark mode). Needs the plugin.
- `riverton-league/`: the plugin. League lists (Important Dates, Divisions, Tournaments, Sponsors, Board Members), League Settings, the custom blocks (division finder, pitching calculator, pitch count table, division matrix, tabs, rules search and more), and the one-click setup that creates the pages.

Needs WordPress 6.6 or newer (built and tested on 7.2).

## Install

1. Zip each folder (`riverton.zip` without `node_modules`, `riverton-league.zip`).
2. In WordPress: Plugins > Add New > Upload, upload `riverton-league.zip`, activate.
3. Appearance > Themes > Add New > Upload, upload `riverton.zip`, activate.
4. League > Set Up Site > **Set up site**. Tick "Move every other page to the Trash" to clear the old site's pages.

## Where things are edited

| What | Where |
| --- | --- |
| Page text, pictures, FAQ answers, rules | Pages > (page) in the editor |
| Dates (one place for the whole site) | League > Important Dates |
| Divisions, ages, pitch counts, division matrix, GameChanger IDs | League > Divisions |
| Tournaments | League > Tournaments |
| Sponsors and logos | League > Sponsors |
| Board members | League > Board Members |
| Season year, registration and umpire links, contact email, GameChanger switch | League > League Settings |
| Menu icon, phone tab bar | The page's "Menu" box in the editor sidebar |
| Footer | Appearance > Editor > Patterns > Footer |

Page text can use `[season]`, `[registration_opens]`, `[tryouts_date]`, `[games_begin]`, `[registration_year]` and `[rb_date key="..."]`; the list is on the League Settings screen.

## Developing

- Styles are Tailwind CSS (same classes as the React site). After changing classes in the theme or plugin: `cd wordpress/riverton && npm install && npm run build`, and commit `assets/css/site.css`.
- Starting page content lives in `riverton-league/content/*.html` (block markup) and league data in `riverton-league/seed/league-data.json`. They're only used by Set Up Site.
- WP-CLI: `wp riverton setup [--replace-pages] [--trash-old-pages]`.
