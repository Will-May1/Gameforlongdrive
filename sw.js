// Keeps the whole game on the phone, so it opens with no signal.
// The list is made by tools/stamp.js. Don't edit it by hand.
// <list>
const VERSION = '3a00fac31b2e';
const FILES = [
  'art/agnes.png',
  'art/black.png',
  'art/bram.png',
  'art/c_barber.png',
  'art/c_bearers.png',
  'art/c_bride.png',
  'art/c_chimney.png',
  'art/c_choir.png',
  'art/c_company.png',
  'art/c_ditch.png',
  'art/c_doorman.png',
  'art/c_eelwife.png',
  'art/c_flock.png',
  'art/c_host.png',
  'art/c_hound.png',
  'art/c_luggage.png',
  'art/c_milkmaid.png',
  'art/c_other.png',
  'art/c_postman.png',
  'art/c_ringer.png',
  'art/c_rookery.png',
  'art/c_toll.png',
  'art/c_vicar.png',
  'art/c_washer.png',
  'art/c_weigh.png',
  'art/cellar.png',
  'art/coach.png',
  'art/crane.png',
  'art/door.png',
  'art/gilpin.png',
  'art/hill.png',
  'art/hob.png',
  'art/inn.png',
  'art/lane.png',
  'art/nettle.png',
  'art/orchard.png',
  'art/parlour.png',
  'art/passing.png',
  'art/plate.png',
  'art/river.png',
  'art/road.png',
  'art/sheet.png',
  'art/shop.png',
  'art/tamsin.png',
  'art/taproom.png',
  'art/toll.png',
  'art/weigh.png',
  'art/window.png',
  'art/wreck.png',
  'css/style.css',
  'fonts/grenze-gotisch-latin-wght-normal.woff2',
  'fonts/vollkorn-latin-wght-italic.woff2',
  'fonts/vollkorn-latin-wght-normal.woff2',
  'icons/180.png',
  'icons/192.png',
  'icons/512.png',
  'index.html',
  'js/data/clues.js',
  'js/data/creatures.js',
  'js/data/deaths.js',
  'js/data/items.js',
  'js/data/people.js',
  'js/data/schools.js',
  'js/data/skills.js',
  'js/data/tally.js',
  'js/game.js',
  'js/main.js',
  'js/rules/encounter.js',
  'js/rules/fight.js',
  'js/rules/mods.js',
  'js/rules/progress.js',
  'js/rules/rng.js',
  'js/rules/skills.js',
  'js/save.js',
  'js/story/compile.js',
  'js/story/ep1/1-road.js',
  'js/story/ep1/2-toll.js',
  'js/story/ep1/3-orchard.js',
  'js/story/ep1/4-inn.js',
  'js/story/ep1/5-between.js',
  'js/story/ep1/index.js',
  'js/story/ep1/mourn.js',
  'js/story/ep2/1-wakes.js',
  'js/story/ep2/2-weigh.js',
  'js/story/ep2/3-wreck.js',
  'js/story/ep2/4-shop.js',
  'js/story/ep2/5-plate.js',
  'js/story/ep2/index.js',
  'js/story/ep2/mourn.js',
  'js/story/ep2/talk.js',
  'js/story/index.js',
  'js/ui/dom.js',
  'js/ui/fight.js',
  'js/ui/names.js',
  'js/ui/screens.js',
  'js/ui/speech.js',
  'manifest.webmanifest'
];
// </list>
const CACHE = `last-coach-${VERSION}`;

self.addEventListener('install', (e) => {
  // Everything or nothing: a half-saved game would break in a tunnel.
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['./', ...FILES].map((f) => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('last-coach-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async (c) => (await c.match(e.request, { ignoreSearch: true })) || fetch(e.request)));
});
