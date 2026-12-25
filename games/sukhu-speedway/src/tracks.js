/* Every level: its road, its arena, and what can go wrong there. Places along a road are fractions of a lap (0 to 1); "lat" is metres right of the middle. */
import { fbm, noise, smooth, hyp } from './util.js';
export const ROAD = 0, OFF = 1, ICE = 2, MUD = 3, WATER = 4, BOOST = 5, DRIFT = 6;

export const TRACKS = [
  { id: 'beach', name: 'Sunburn Bay', about: 'Sand, tide pools and short tempered crabs. The tide washes over the shore road.', g: 22, hw: 8.5, edge: 7,
    pts: [[-160, 62, 3], [-80, 96, 2.2], [10, 106, 2], [95, 88, 2.4], [170, 92, 4], [208, 38, 8], [165, -12, 10], [95, -18, 8], [58, -72, 12], [108, -130, 18], [58, -188, 20], [-30, -168, 16], [-75, -100, 12], [-150, -108, 10], [-216, -58, 8], [-216, 14, 5]],
    nat: (x, z) => 6 + fbm(x * .011, z * .011, 4, 3) * 16 - smooth(88, 150, z + noise(x * .02, 0, 9) * 14) * 16, sea: 0,
    ramps: [[.36, 10, 2.2, 0, 11], [.66, 10, 2.4, 0, 11]], boosts: [[.055, 0], [.5, -3], [.86, 3]], patches: [[.115, -4, 5, WATER], [.2, 4, 5, WATER], [.42, 5, 4.5, MUD], [.74, -4, 5, MUD], [.93, 3, 4.5, WATER]],
    rocks: [[.03, 12, 2], [.09, -12, 1.8], [.27, 6.5, 1.5], [.33, -7, 1.6], [.45, -6.5, 1.5], [.57, 7, 1.7], [.7, 12, 2], [.79, 6.5, 1.5], [.9, -7, 1.6]],
    waves: [[.085, .245]], move: [['cross', 'crab', .06, 11, 7, 1], ['cross', 'crab', .16, 11, 8, 1], ['cross', 'crab', .29, 10, 7, 1], ['cross', 'crab', .61, 10, 6.5, 1], ['cross', 'crab', .83, 10, 7.5, 1], ['cross', 'ball', .54, 12, 6, 1.6]],
    beasts: [['pelican', .13, -13, 'fish'], ['pelican', .48, 13, 'fish'], ['pelican', .88, 13, 'fish']] },
  { id: 'jungle', name: 'Howler Hollow', about: 'A muddy forest trail. The monkeys have more bananas than manners.', g: 22, hw: 8, edge: 6,
    pts: [[0, 150, 6], [90, 166, 8], [176, 122, 10], [192, 40, 14], [130, -4, 12], [148, -76, 16], [206, -132, 20], [140, -196, 22], [45, -172, 16], [16, -96, 12], [-42, -58, 10], [-95, -115, 14], [-175, -152, 16], [-222, -76, 12], [-172, -4, 8], [-98, 18, 6], [-112, 90, 4], [-70, 146, 4]],
    nat: (x, z) => 10 + fbm(x * .012, z * .012, 4, 5) * 26, sea: null,
    ramps: [[.215, 10, 2.2, 0, 10], [.585, 10, 2.5, 0, 10]], boosts: [[.05, 0], [.45, 0], [.8, 0]], patches: [[.1, 3, 5, MUD], [.16, -3.5, 4.5, MUD], [.38, 4, 5, MUD], [.52, -4, 5, MUD], [.7, 3, 5.5, MUD], [.9, -3, 5, WATER]],
    rocks: [[.07, -6.5, 1.5], [.27, 6.5, 1.6], [.34, -7, 1.7], [.49, 6.8, 1.5], [.64, -6.5, 1.6], [.77, 6.6, 1.5]], logs: [[.135, 0, 6], [.42, -3, 5], [.67, 3, 5], [.95, 0, 6]],
    move: [['roll', 'log', .3, .24, 7], ['cross', 'boar', .55, 11, 5.5, 1.3], ['cross', 'boar', .86, 11, 6, 1.3]],
    beasts: [['monkey', .11, 9.5, 'banana'], ['monkey', .2, -9.5, 'banana'], ['monkey', .36, -9.5, 'banana'], ['monkey', .5, 9.5, 'banana'], ['monkey', .73, -9.5, 'banana'], ['monkey', .92, 9.5, 'banana']] },
  { id: 'snow', name: 'Yeti Pass', about: 'Up a frozen mountain and down again. Mind the ice, the drifts and the locals.', g: 22, hw: 8.5, edge: 5.5,
    pts: [[-30, 182, 4], [-120, 168, 6], [-196, 112, 12], [-182, 30, 20], [-108, -4, 26], [-130, -80, 34], [-192, -150, 40], [-110, -206, 42], [-20, -172, 38], [20, -95, 30], [90, -70, 24], [150, -130, 20], [216, -92, 16], [206, 0, 12], [130, 40, 9], [78, 95, 6], [55, 165, 4]],
    nat: (x, z) => 14 + fbm(x * .01, z * .01, 5, 8) * 44 + smooth(60, -200, z) * 18, sea: null,
    ramps: [[.42, 10, 2, 0, 11], [.79, 10, 2.5, 0, 11]], boosts: [[.14, 0], [.34, 0], [.9, 0]], patches: [[.08, 0, 7, ICE], [.24, -3, 7, ICE], [.48, 2, 7.5, ICE], [.6, 0, 7, ICE], [.72, -2, 7, ICE], [.95, 3, 6, ICE]],
    rocks: [[.18, 7, 1.6], [.39, -7, 1.6], [.66, 7, 1.7], [.85, -7, 1.6]], drifts: [[.11, 5, 3], [.2, -5, 3], [.29, 4, 3.2], [.45, -5, 3], [.55, 5, 3], [.69, 4, 3.2], [.87, 4.5, 3]],
    move: [['roll', 'snowball', .4, .3, 8], ['roll', 'snowball', .66, .57, 8.5]],
    beasts: [['yeti', .16, 11.5, 'snow'], ['yeti', .37, -11.5, 'snow'], ['yeti', .53, 11.5, 'snow'], ['yeti', .82, -11.5, 'snow']] },
  { id: 'space', name: 'Orbit Nine', about: 'A ring road around a space station. Some of the railings are missing.', g: 17, hw: 9, edge: .7, thin: 1,
    pts: [[0, 190, 10], [110, 180, 14], [192, 110, 22], [172, 20, 16], [92, -12, 8], [110, -90, 14], [192, -150, 24], [100, -216, 28], [-10, -182, 20], [-52, -92, 12], [-130, -60, 18], [-212, -110, 26], [-226, -10, 18], [-142, 50, 10], [-190, 130, 8], [-110, 190, 8]],
    nat: () => -999, sea: null, open: [[.12, .17], [.3, .345], [.62, .67], [.84, .88]], holes: [[.415, 7], [.745, 8]],
    ramps: [[.405, 9, 2.2, 0, 18], [.735, 9, 2.4, 0, 18]], boosts: [[.04, 0], [.24, 0], [.395, 0], [.53, 0], [.722, 0], [.92, 0]], patches: [[.2, 4, 5, ICE], [.48, -4, 5, ICE], [.8, 4, 5, ICE]],
    rocks: [], move: [['cross', 'asteroid', .09, 26, 7, 2], ['cross', 'asteroid', .27, 26, 8, 2.2], ['cross', 'asteroid', .57, 26, 7.5, 2], ['cross', 'asteroid', .9, 26, 7, 2.2], ['gate', 'beam', .35, 0, 4], ['gate', 'beam', .69, 0, 4.4]],
    beasts: [['ufo', .15, 13, 'slime'], ['ufo', .33, -13, 'slime'], ['ufo', .6, 13, 'slime'], ['ufo', .86, -13, 'slime']] },
  { id: 'planet', name: 'Vermil IV', about: 'Red dust, low gravity, and something large moving about underneath.', g: 13, hw: 9, edge: 7,
    pts: [[-10, 172, 6], [-110, 182, 8], [-202, 122, 14], [-152, 48, 10], [-212, -30, 16], [-182, -130, 22], [-82, -182, 16], [-34, -110, 10], [38, -62, 8], [100, -130, 14], [190, -166, 20], [222, -70, 16], [142, -20, 10], [192, 60, 12], [152, 146, 9], [72, 180, 6]],
    nat: (x, z) => { const c = noise(x * .016, z * .016, 21); return 9 + fbm(x * .01, z * .01, 4, 13) * 30 + smooth(.35, .7, c) * 9; }, sea: null,
    ramps: [[.17, 10, 2, 0, 12], [.46, 10, 2.2, 0, 12], [.76, 10, 2.2, 0, 12]], boosts: [[.07, 0], [.37, 0], [.68, 0]], patches: [[.12, 4, 5, MUD], [.31, -4, 5, MUD], [.57, 4, 5, MUD], [.88, -4, 5, MUD]],
    rocks: [[.05, -7, 1.8], [.24, 7, 1.7], [.35, -7, 1.7], [.52, 7.4, 1.8], [.64, -7, 1.7], [.83, 7, 1.8], [.95, -12, 2.4]],
    move: [['geyser', 'geyser', .1, 3, 5], ['geyser', 'geyser', .28, -3, 6], ['geyser', 'geyser', .43, 4, 5.5], ['geyser', 'geyser', .61, -4, 5], ['geyser', 'geyser', .8, 2, 6], ['cross', 'devil', .21, 13, 8, 2.2], ['cross', 'devil', .72, 13, 9, 2.2]],
    beasts: [['worm', .14, 0, 'worm'], ['worm', .4, 0, 'worm'], ['worm', .55, 0, 'worm'], ['worm', .9, 0, 'worm']] },
  { id: 'world', name: 'Postcard Grand Prix', about: 'Under the Eiffel Tower, past the pyramids, along the Great Wall and over the Golden Gate, before lunch.', g: 22, hw: 8.5, edge: 5.5,
    pts: [[0, 202, 4], [100, 206, 4], [196, 162, 5], [216, 60, 6], [150, 0, 6], [206, -72, 8], [180, -166, 10], [80, -196, 12], [20, -130, 14], [-60, -95, 12], [-92, -180, 10], [-186, -186, 8], [-226, -90, 8], [-162, -20, 8], [-216, 60, 9], [-190, 160, 8], [-95, 192, 6]],
    nat: (x, z) => 5 + fbm(x * .01, z * .01, 3, 31) * 6 - smooth(95, 50, hyp(x + 245, z - 92)) * 15, sea: -2, bridge: [.79, .885],
    ramps: [[.3, 10, 2.2, 0, 11], [.63, 10, 2.3, 0, 11]], boosts: [[.05, 0], [.4, 0], [.86, 0]], patches: [[.15, -4, 5, MUD], [.24, 4, 5, MUD], [.55, -4, 5, WATER], [.7, 4, 5, WATER]],
    rocks: [[.2, 7, 1.6], [.27, -7, 1.6], [.45, 7, 1.5], [.67, -7, 1.6]],
    move: [['cross', 'camel', .19, 12, 9, 1.6], ['cross', 'camel', .27, 12, 10, 1.6], ['cross', 'taxi', .58, 13, 6, 2], ['cross', 'taxi', .685, 13, 6.5, 2], ['cross', 'pigeons', .06, 11, 7, 1.4], ['cross', 'pigeons', .96, 11, 7.5, 1.4]],
    beasts: [['mummy', .17, 11, 'wrap'], ['mummy', .23, -11, 'wrap'], ['lion', .42, 11.5, 'fire'], ['lion', .48, -11.5, 'fire'], ['pelican', .82, 9.5, 'fish']] },
  { id: 'neon', name: 'Neon Mile High', about: 'A sky road over a city that never pays its power bill. Watch the traffic drones.', g: 22, hw: 9, edge: .7, thin: 1,
    pts: [[20, 176, 8], [-80, 186, 8], [-186, 166, 12], [-212, 76, 16], [-132, 40, 14], [-90, -30, 10], [-160, -95, 14], [-142, -186, 20], [-40, -196, 24], [20, -125, 18], [110, -150, 14], [200, -182, 18], [216, -80, 24], [150, -25, 20], [90, 30, 12], [160, 90, 8], [126, 166, 8]],
    nat: () => -999, sea: null, open: [[.2, .235], [.5, .535], [.77, .805]], holes: [[.605, 9]],
    ramps: [[.31, 10, 2.2, 0, 11], [.594, 9, 2.5, 0, 18]], boosts: [[.05, 0], [.28, 0], [.45, 0], [.582, 0], [.72, 0], [.9, 0]], patches: [[.14, 4, 5, ICE], [.4, -4, 5, ICE], [.68, 4, 5, ICE]],
    rocks: [], move: [['cross', 'drone', .1, 13, 5, 1.5], ['cross', 'drone', .25, 13, 6, 1.5], ['cross', 'drone', .47, 13, 5.5, 1.5], ['cross', 'drone', .83, 13, 5, 1.5], ['gate', 'beam', .17, 0, 3.6], ['gate', 'beam', .37, 0, 4], ['gate', 'beam', .65, 0, 3.8], ['gate', 'beam', .95, 0, 4.2]],
    beasts: [['sentry', .12, 11, 'zap'], ['sentry', .34, -11, 'zap'], ['sentry', .56, 11, 'zap'], ['sentry', .8, -11, 'zap']] }
];
/* Arenas for versus: round, one per level. Ramps: x, z, direction, length, width, height. */
const A = { R: 78, ramps: [[0, 44, Math.PI, 12, 11, 2.6], [0, -44, 0, 12, 11, 2.6], [44, 0, -Math.PI / 2, 12, 11, 2.6], [-44, 0, Math.PI / 2, 12, 11, 2.6]], boosts: [[31, 31, -2.356], [-31, -31, .785], [31, -31, -.785], [-31, 31, 2.356]] };
export const ARENAS = {
  beach: { ...A, name: 'Tide Pool Pit', mound: 3.2, rocks: [[22, 12, 2.2], [-20, -16, 2.2], [14, -26, 2], [-14, 27, 2], [55, 30, 2.6], [-56, -28, 2.6], [30, -56, 2.4], [-32, 54, 2.4]], patches: [[50, -22, 7, WATER], [-50, 24, 7, WATER], [0, 62, 6, WATER], [0, -62, 6, MUD]], move: [['cross', 'crab', 40, 50, 60, 10, 7, 1], ['cross', 'crab', -60, -8, -30, -50, 8, 1], ['cross', 'ball', -30, 60, 40, 60, 7, 1.6]], beasts: [['pelican', 76, 0, 'fish'], ['pelican', -76, 0, 'fish'], ['pelican', 0, 76, 'fish']] },
  jungle: { ...A, name: 'Banana Court', mound: 3, rocks: [[24, 10, 2.2], [-24, -10, 2.2], [12, -28, 2], [-12, 28, 2], [56, 26, 2.6], [-54, -30, 2.6]], patches: [[50, -24, 8, MUD], [-48, 26, 8, MUD], [20, 60, 6, MUD], [-20, -60, 6, WATER]], logs: [[24, -46, .6, 6], [-24, 46, .6, 6]], move: [['cross', 'boar', -66, 14, -14, 66, 7, 1.3], ['cross', 'boar', 66, -14, 14, -66, 8, 1.3]], beasts: [['monkey', 76, 10, 'banana'], ['monkey', -76, -10, 'banana'], ['monkey', 10, -76, 'banana'], ['monkey', -10, 76, 'banana']] },
  snow: { ...A, name: 'Frozen Bowl', mound: 4, rocks: [[24, 14, 2.2], [-24, -14, 2.2], [56, -26, 2.6], [-56, 26, 2.6]], patches: [[0, 26, 9, ICE], [0, -26, 9, ICE], [54, 24, 9, ICE], [-54, -24, 9, ICE]], drifts: [[26, -26, 3.2], [-26, 26, 3.2], [62, 0, 3.2], [-62, 0, 3.2]], move: [['cross', 'snowball', -60, 36, 36, 60, 9, 2.4], ['cross', 'snowball', 60, -36, -36, -60, 9.5, 2.4]], beasts: [['yeti', 76, 0, 'snow'], ['yeti', -76, 0, 'snow'], ['yeti', 0, -76, 'snow']] },
  space: { ...A, R: 70, name: 'Docking Bay', thin: 1, mound: 0, open: 1, pit: 9, rocks: [[24, 24, 2.4], [-24, -24, 2.4], [24, -24, 2.4], [-24, 24, 2.4]], patches: [[50, 0, 7, ICE], [-50, 0, 7, ICE]], move: [['cross', 'asteroid', -80, 30, 80, 46, 9, 2.4], ['cross', 'asteroid', 80, -30, -80, -46, 10, 2.4], ['cross', 'asteroid', -40, -80, -30, 80, 11, 2]], beasts: [['ufo', 64, 40, 'slime'], ['ufo', -64, -40, 'slime']] },
  planet: { ...A, name: 'Crater Kelva', mound: 4.5, rocks: [[26, 8, 2.4], [-26, -8, 2.4], [8, -30, 2.2], [-8, 30, 2.2], [54, -34, 2.8], [-54, 34, 2.8]], patches: [[50, 24, 7, MUD], [-50, -24, 7, MUD]], move: [['geyser', 'geyser', 24, -48, 5], ['geyser', 'geyser', -24, 48, 6], ['geyser', 'geyser', 60, 6, 5.5], ['geyser', 'geyser', -60, -6, 6.5], ['cross', 'devil', -50, 50, 50, 56, 11, 2.4]], beasts: [['worm', 40, 40, 'worm'], ['worm', -40, -40, 'worm'], ['worm', 40, -40, 'worm'], ['worm', -40, 40, 'worm']] },
  world: { ...A, name: 'Colosseum', mound: 2.6, rocks: [[25, 10, 2.2], [-25, -10, 2.2], [10, -27, 2], [-10, 27, 2], [56, 30, 2.4], [-56, -30, 2.4], [56, -30, 2.4], [-56, 30, 2.4]], patches: [[0, 62, 6, MUD], [0, -62, 6, MUD]], move: [['cross', 'camel', -60, 20, 60, 24, 14, 1.6], ['cross', 'taxi', 60, -20, -60, -24, 9, 2]], beasts: [['lion', 76, 0, 'fire'], ['lion', -76, 0, 'fire'], ['mummy', 0, 76, 'wrap']] },
  neon: { ...A, R: 72, name: 'Rooftop Riot', thin: 1, mound: 0, open: 1, rocks: [[0, 0, 5], [26, 26, 2.2], [-26, -26, 2.2], [26, -26, 2.2], [-26, 26, 2.2]], patches: [[50, 0, 7, ICE], [-50, 0, 7, ICE]], move: [['cross', 'drone', -60, 30, 60, 36, 8, 1.6], ['cross', 'drone', 60, -30, -60, -36, 8.5, 1.6]], beasts: [['sentry', 60, 48, 'zap'], ['sentry', -60, -48, 'zap'], ['sentry', -60, 48, 'zap']] }
};
