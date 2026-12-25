# Sukhu Speedway

A kart game with weapons, from an idea by Sukhu. It comes only through the arcade launcher.

* `src/` holds the game, `node build.mjs` turns it into `js/game.js` (run `npm install` here first)
* `node tests/sim.mjs` plays every level with computer drivers, `node tests/net.mjs` plays two computers against each other over a slow connection
* `python3 tools/gifs.py` draws the chat's animated pictures

`src/sim.js` is the match itself and draws nothing. `src/world.js` and `src/tracks.js` are the levels, `src/scene.js` and `src/stage.js` draw them, `src/net.js` is the online part.

Uses [three.js](https://threejs.org) and [PeerJS](https://peerjs.com) (MIT) and the Bagel Fat One and Sofia Sans typefaces (SIL Open Font License).
