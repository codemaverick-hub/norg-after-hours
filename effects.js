// Default effect layout for studio.html. It loads for the Lion art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "nl-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/lion-cabin.png (1672x941, same framing as the Kling loop).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal). flame = flickering lantern light.
// water: areas of open water in the cove. The "Shimmer" slider puts moonlight glints there and the
// "Sea mist" slider drifts soft mist across them. No rain: it's a clear, moonlit night.
window.DEFAULT_FX = {
  match: /lion-/i,
  aspect: 1672 / 941,
  fx: {
    emit: [
      { t: "flame", x: .437, y: .150, s: 1.1, a: .8 },  // brass ship's lantern (flicker)
      { t: "glow",  x: .437, y: .150, s: .9, a: .5 },
      { t: "flame", x: .746, y: .190, s: .7, a: .55 },  // paper lantern
      { t: "glow",  x: .659, y: .414, s: .35, a: .4 },  // lamp posts on the pier
      { t: "glow",  x: .764, y: .404, s: .35, a: .4 },
      { t: "glow",  x: .560, y: .272, s: .4, a: .25 },  // moon
      { t: "steam", x: .331, y: .335, s: .5, a: .4 },   // tin mug (thin wisp on top of Kling's steam)
    ],
    rain: [],
    water: [
      { x: .455, y: .468, w: .320, h: .170 },           // the cove, from the ship to the pier
    ],
  },
  settings: { dust: 30, embers: 30, snow: 8 },
  // Black Tide albums: the studio adds 40 more glints, more mist and a cold moonlight glow from above.
  metal: { settings: { dust: 22 }, glow: .85 },
};
