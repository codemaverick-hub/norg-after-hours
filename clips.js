// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. You can also drop several clips on the page at once.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
window.CLIP_XFADE = 0.4;
window.CLIPS = [
  { src: "art/lion-cabin-loop.mp4", repeat: 1 },   // pose A: swaying to the music, tin mug in both hands
  // Optional later (same idea as Bastok's pose B): add a second pose and the two transitions.
  // { src: "art/lion-a-to-b.mp4",      repeat: 1 },
  // { src: "art/lion-pose-b-loop.mp4", repeat: 8 },
  // { src: "art/lion-b-to-a.mp4",      repeat: 1 },
];
