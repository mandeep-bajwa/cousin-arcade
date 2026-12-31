// Where the launcher looks for new games and updates. With more than one address, the newest catalog wins.
// The repository was renamed from cousin-arcade; GitHub sends the old address on to the new one.
const test = !require('electron').app.isPackaged && process.env.ARCADE_TEST_SOURCE;
module.exports = {
  sources: test ? [test] : ['https://raw.githubusercontent.com/mandeep-bajwa/rajahs-arcade/main/', 'https://raw.githubusercontent.com/mandeep-bajwa/cousin-arcade/main/'],
  // Games are served to themselves from this address so saves, invite links and online rooms work as they do on the web.
  gameHost: 'https://mandeep-bajwa.github.io/',
  // Invite links lead here; the page opens the launcher in the right room, or offers it to people who do not have it yet.
  invites: 'https://mandeep-bajwa.github.io/rajahs-arcade/',
  // Where each game keeps the player's name, so it only has to be typed once. A new game can say so itself with "nameKey" in catalog.json.
  names: { 'cousin-crossfire': { key: 'cs-nick', json: true, max: 12 }, cinderwake: { key: 'cinderwake.nick', max: 14 }, 'rubber-regime': { key: 'rr-name', max: 12 }, thawbreakers: { key: 'thaw.name', json: true, max: 14 }, 'sukhu-speedway': { key: 'ss-name', json: true, max: 14 } },
  // Big files can also wait at this address (a release named "files"); the catalogue says which ones do. The repository stays as the second place to look.
  files: test ? test + 'files/' : 'https://github.com/mandeep-bajwa/rajahs-arcade/releases/download/files/',
  downloads: 'https://github.com/mandeep-bajwa/rajahs-arcade/releases/latest'
};
