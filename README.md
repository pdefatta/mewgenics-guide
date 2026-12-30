# Mewgenics pocket guide

An unofficial mobile companion guide for Mewgenics, written with the Switch 2 version in mind. It starts as a brand-new save and covers all three acts.

## What's in it

- **Next**: one goal at a time, with more help if you ask for it. It also shows what just opened and a map of each act.
- **Cats**: who in town wants which cat, kitten odds, and a collar team picker.
- **Run**: event choices with rough odds for your cat, and what fire, water, ice, shock and wind do to each surface.
- **Bosses**: how to win each fight.
- **Town**: a counter for the cats you send to each person.
- **Setup**: Switch 2 control tips, backup, and spoilers.

Areas, bosses, collars and people stay hidden until you reach them. **Show spoilers** is on the Setup page, linked from the top of Next.

## Put it online

In the repository, open Settings, then Pages. Under Build and deployment, choose Deploy from a branch, then `main` and `/ (root)`. The address appears there after a minute or two.

## Put it on your phone

1. Open the site in Safari (iPhone) or Chrome (Android).
2. iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app.
3. Open it from the new icon while online. After that it works offline.

Everything you tick stays on your device. Back it up or restore it under Setup. On iPhone, add the guide to your Home Screen before you tick anything, because Safari's copy doesn't carry over to the icon.

## Change the guide

It is plain HTML, CSS and JavaScript with no build step. After changing any file, also change `VERSION` in `sw.js`, or phones will keep showing the old copy. If you add, move or rename a file, update the `FILES` list in `sw.js` too.

- `index.html` and `css/guide.css`: layout and styles
- `js/`: `app.js` pages, `art.js` drawings, `install.js` offline support
- `data/`: `story.js` areas, goals, collars, people and tips, `bosses.js` fights, `events.js` events, surface reactions and sources
- `icons/`: Home Screen icons

Goals, areas, people and bosses each have an `id`, and collars are saved by name. Saved ticks depend on them, so change the other words freely but keep those.

Keep `index.html`, `sw.js` and `manifest.webmanifest` in the top folder. Please don't commit official game art, because the repository may be public.

## Known gaps

- Many events that can appear anywhere only have full results for one choice.
- The Necromancer, Tinkerer, Psychic and Monk collars have no stat numbers.
- The final boss has very little advice.

## Credits

Sources are listed on the Setup page in the guide. This is a fan project. It is not affiliated with or endorsed by Edmund McMillen or Tyler Glaiel, who made Mewgenics. The icon and drawings are original.
