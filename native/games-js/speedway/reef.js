/* The underwater level, only in this version of the game. */
export function reef9(TRACKS, ARENAS, A, K) {
  TRACKS.push({ id: 'reef', name: 'Bubble Reef', about: 'A road along the sea floor. Every ride gets its own bubble, and missiles become torpedoes.', g: 14, hw: 8.5, edge: 6,
    pts: [[0, 176, 6], [92, 190, 8], [184, 158, 12], [212, 72, 16], [150, 14, 12], [176, -62, 10], [216, -140, 14], [136, -200, 18], [48, -150, 12], [-24, -88, 8], [-70, -170, 12], [-164, -196, 16], [-222, -118, 14], [-150, -50, 10], [-70, 10, 8], [-140, 70, 10], [-214, 110, 12], [-160, 186, 10], [-80, 186, 7]],
    nat: (x, z) => 7 + K.fbm(x * .011, z * .011, 4, 17) * 24 + K.smooth(.25, .6, K.noise(x * .014, z * .014, 33)) * 13, sea: null,
    ramps: [[.2, 10, 2.2, 0, 11], [.53, 10, 2.4, 0, 11], [.8, 10, 2.2, 0, 11]], boosts: [[.05, 0], [.36, 0], [.66, 0], [.9, 0]], patches: [[.13, -4, 5, K.MUD], [.3, 4, 5, K.MUD], [.6, -4, 4.5, K.MUD], [.87, 4, 5, K.MUD]],
    rocks: [[.09, 7, 1.7], [.17, -7, 1.6], [.33, -6.8, 1.6], [.46, 7, 1.7], [.63, 7, 1.6], [.74, -7, 1.7], [.95, 12, 2.2]],
    move: [['cross', 'jelly', .11, 11, 8, 1.4], ['cross', 'shark', .27, 14, 9, 2], ['cross', 'crab', .4, 11, 7, 1], ['cross', 'jelly', .5, 11, 7, 1.4], ['cross', 'shark', .69, 14, 8.5, 2], ['cross', 'crab', .84, 11, 7.5, 1], ['geyser', 'geyser', .15, 3, 5.5], ['geyser', 'geyser', .44, -3, 6], ['geyser', 'geyser', .77, 3, 5]],
    beasts: [['octopus', .07, 11, 'slime'], ['octopus', .31, -11, 'slime'], ['octopus', .58, 11, 'slime'], ['octopus', .92, -11, 'slime']] });
  ARENAS.reef = { ...A, name: 'Sunken Court', mound: 3, rocks: [[24, 12, 2.2], [-24, -12, 2.2], [12, -27, 2], [-12, 27, 2], [56, 28, 2.6], [-56, -28, 2.6]], patches: [[50, -24, 7, K.MUD], [-50, 24, 7, K.MUD]], move: [['cross', 'jelly', 40, 50, 60, 10, 7, 1.4], ['cross', 'jelly', -60, -8, -30, -50, 8, 1.4], ['cross', 'shark', -62, 34, 40, 62, 9, 2], ['geyser', 'geyser', 60, 6, 5.5], ['geyser', 'geyser', -60, -6, 6.5]], beasts: [['octopus', 76, 0, 'slime'], ['octopus', -76, 0, 'slime'], ['octopus', 0, 76, 'slime']] };
}
