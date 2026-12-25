// Where the launcher looks for new games and updates. With more than one address, the newest catalog wins.
const test = !require('electron').app.isPackaged && process.env.ARCADE_TEST_SOURCE;
module.exports = {
  sources: test ? [test] : ['https://raw.githubusercontent.com/mandeep-bajwa/cousin-arcade/main/'],
  // Games are served to themselves from this address so saves, invite links and online rooms work as they do on the web.
  gameHost: 'https://mandeep-bajwa.github.io/',
  downloads: 'https://github.com/mandeep-bajwa/cousin-arcade/releases/latest'
};
