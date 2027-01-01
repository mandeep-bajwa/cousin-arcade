# Rajah's Arcade

One launcher for all the games, for Windows and Mac. It keeps every game up to date, and new games show up in it by themselves. Rajah is a brown dachshund. The games lie along his back, so he gets longer with every new one.

It was called Cousin Arcade up to version 1.4. The program's folder, the games' own addresses and the `cousinarcade://` invite links keep the old name so that everything already installed goes on working. Do not make a new repository called `cousin-arcade`: launchers up to 1.5.1 still look there and rely on GitHub sending them on to this one. `node tools/rajah.mjs icon out.svg` and `node tools/rajah.mjs dog out.html` draw him.

## Get it

Download the latest installer from the [releases page](https://github.com/mandeep-bajwa/rajahs-arcade/releases):

* **Windows:** `Rajahs-Arcade-Windows-Setup.exe`. Windows may say it does not know the app. Choose **More info**, then **Run anyway**.
* **Mac:** `Rajahs-Arcade-Mac-Apple-Silicon.zip` for M1 and newer, `Rajahs-Arcade-Mac-Intel.zip` for older Macs. Unzip, move the app to Applications and open it. The first time, macOS blocks it. Go to **System Settings, Privacy & Security**, scroll down and choose **Open Anyway**.

## Play together

Open a game, make a room and send the invite link or code. Friends paste it into **Join a room** in their launcher. Players connect directly to each other, so some work and hospital networks block it.

## Release something

Everything the launcher shows comes from `catalog.json` on the `main` branch. Launchers look for changes when they start, every 20 minutes, and before a game opens.

First run `npm install`. Then:

```
# a new version of a game
node tools/ship.mjs rubber-regime games/rubber-regime --version 1.2 --note "What changed"

# a brand new game, with its details in a JSON file and a cover picture
node tools/ship.mjs my-game path/to/game --version 1.0 --details details.json --art cover.jpg --note "First version"

# the launcher itself
node tools/ship-launcher.mjs 1.2.0 --note "What changed"
```

Commit and push the result to release it. A game is a folder with an `index.html`. Details for a new game look like this:

```
{ "name": "My Game", "tagline": "One line.", "about": "A few sentences.", "players": "1 to 8 players online",
  "color": "#8fc3cf", "ink": "#12303a", "room": { "link": "?room={code}", "code": "^[A-Z]{5}$", "hint": "Codes have five letters." } }
```

`room.link` is what the launcher adds to the game's address to join a room. Games connect players with PeerJS, using a room name that starts with the game's own id.

`node tools/build.mjs` makes the installers. They only need rebuilding when `shell` in `launcher/boot.js` goes up, for example for a new Electron. Everything else reaches people through the launcher.

Launchers up to 1.3 also read the old `arcade` branch of the rubber-regime repository. Leave it in place; the higher catalog number wins, so this repository is the one they follow.

## Problem reports

**Report a problem** in the launcher opens a GitHub issue with the version, computer, graphics card and recent errors filled in. `native/BUGS.md` explains how they are looked into, and how to build, test and release a fix to a game from an empty machine.

## Invites and names

The page in `docs/` is published from the `gh-pages` branch at https://mandeep-bajwa.github.io/rajahs-arcade/. A link such as `https://mandeep-bajwa.github.io/rajahs-arcade/#sukhu-speedway/ABCDE` opens the launcher in that room, fetches the game if it is missing, and offers the launcher to anyone who does not have it. After changing the page, copy `docs/` to that branch and push it.

The player's name is kept by the launcher and written into each game before it starts. `launcher/config.js` lists where each game keeps it; a new game can say so in its details with `"nameKey": { "key": "my-name", "json": false, "max": 14 }`.

## Art packs

Big files (scanned surfaces, models, skies, sound) live in packs that are downloaded once and shared between versions. `tools/art/` fetches and converts them, `tools/art/packs.json` lists the packs and which games use them, and `node tools/pack.mjs <art folder>` puts them in the launcher. A game must still run without its art. All of it is CC0; see CREDITS.txt inside the packs.

Cinderwake's soldiers: body from "Sci-fi Soldiers 2" (OpenGameArt, CC0), motions from Quaternius' Universal Animation Library (CC0), guns from his Sci-Fi Essentials Kit (CC0), joined by `native/bake/soldiers*`. Explosions: Unity Labs' free VFX image sequences (CC0), `native/bake/blasts.py`. Rubber Regime's buildings and vehicles are our own, made by `native/bake/toys.py`, and so are Cousin Crossfire's tanks (`native/bake/tanks.py`) and the crew and creatures of Thawbreakers (`native/bake/lanterns.py`), and the vehicles of Cinderwake (`native/bake/vehicles.py`). Cinderwake's buildings and guns are made by `native/bake/buildings.py`, the Skein army and its buildings by `native/bake/skein.py`; both use `vehicles_gen.gd` to turn the result into models.

## Friends

The friends list lives in `launcher/ui/friends.js`. Launchers talk straight to each other and find each other through the public PeerJS service that the games use as well, so there is no server and no account. Two friends share a secret that is made when a request is accepted, and each has to prove that it knows it before it is told anything. Games write the room they are in to a small file (`--status=`), which the launcher passes on. `tests/friends.mjs` tries it all with two launchers.

## Art in layers

`tools/ship-native.mjs` only packs the art that is new or different since the last version and adds it as one more layer, so a small change is a small download. `--whole 1` packs everything afresh.

## Thanks

Some of the music in Sukhu Speedway was given to everyone (CC0) on OpenGameArt: "reggae" by Pro Sensory, "Tribal" by Of Far Different Nature, "Midnight Drive" by congusbongus, "Space City" by MintoDog and "Underwater" by Cleyton Kauffman.

The smoke in the Godot games is based on the smoke in [Tire Money](https://github.com/danteboiz420/tire-money) by Oversight Supply, used under the MIT License:

```
MIT License

Copyright (c) 2026 Oversight Supply

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
