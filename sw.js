/* IronLog offline cache. Bump CACHE when any listed file changes. */
const CACHE = 'ironlog-v4.20.3';
const FILES = ['./', './index.html', './IronLog.html', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
/* Exercise pictures have their own cache, kept between releases so they download once. Rename PICCACHE if a picture is replaced. */
const PICCACHE = 'ironpics-1';
const PICS = 'alternating-dumbbell-curl arnold-press back-extension back-squat band-curl barbell-bulgarian-split-squat barbell-curl barbell-lunge barbell-row barbell-shrug bench-dip bench-press bicycle-crunch bodyweight-glute-bridge box-jump.jpg box-squat burpee.jpg cable-crossover cable-curl cable-front-raise cable-hip-adduction cable-kickback cable-rear-delt-fly cable-shrug cable-upright-row chest-dip chest-press-machine chin-up close-grip-bench-press close-grip-lat-pulldown concentration-curl cross-body-hammer-curl crunch deadlift decline-bench-press decline-chest-press-machine decline-dumbbell-press decline-push-up decline-sit-up diamond-push-up donkey-calf-raise drag-curl dumbbell-bench-press dumbbell-curl dumbbell-fly dumbbell-kickback dumbbell-preacher-curl dumbbell-pullover dumbbell-romanian-deadlift dumbbell-row dumbbell-shoulder-press dumbbell-shrug dumbbell-skull-crusher dumbbell-wrist-curl.jpg ez-bar-curl front-raise front-squat good-morning hack-squat hammer-curl handstand-push-up.jpg hip-abduction-machine hip-adduction-machine incline-bench-press incline-chest-press-machine incline-dumbbell-curl incline-dumbbell-fly incline-dumbbell-press inverted-row jm-press kettlebell-swing.jpg l-sit.jpg lat-pulldown lateral-raise leg-extension leg-press-calf-raise leg-press lying-leg-curl lying-leg-raise machine-bicep-curl machine-dip machine-preacher-curl machine-shoulder-press machine-triceps-extension muscle-up.jpg neutral-grip-pull-up overhead-cable-curl overhead-dumbbell-triceps-extension overhead-press.jpg overhead-squat pec-deck pistol-squat.jpg plank.jpg preacher-curl pull-up push-up rear-delt-fly reverse-grip-lat-pulldown reverse-grip-pushdown reverse-lunge romanian-deadlift rope-hammer-curl rope-pushdown seated-barbell-press seated-cable-row seated-calf-raise seated-leg-curl side-plank single-arm-cable-pushdown sissy-squat sit-up.jpg skull-crusher sled-pull.jpg smith-machine-bench-press smith-machine-incline-press smith-machine-shrug smith-machine-squat spider-curl standing-calf-raise standing-leg-curl step-up straight-arm-pulldown superman t-bar-row tate-press thruster.jpg triceps-dip triceps-pushdown turkish-get-up.jpg upright-row walking-lunge yates-row zercher-squat zottman-curl'.split(' ').map(f => './pics/' + (/\./.test(f) ? f : f + '.png'));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(savePics).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('ironlog-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

/* A picture that fails is left out (the app shows its drawing) and is tried again when it is opened. */
function savePics() {
  return caches.open(PICCACHE).then(async c => {
    const left = PICS.slice();
    const next = async () => { for (let p; (p = left.shift());) if (!await c.match(p)) await c.add(p).catch(() => null); };
    await Promise.all([1, 2, 3, 4, 5, 6].map(next));
  }).catch(() => null);
}

/* Cache first so it opens instantly offline; refresh the cached copy in the background when online. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  if (/\/pics\/[^/]+\.(png|jpg)$/.test(new URL(req.url).pathname)) {
    e.respondWith(caches.open(PICCACHE).then(async c => (await c.match(req)) || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    }).catch(() => Response.error())));
    return;
  }
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(req, {ignoreSearch: true});
    const net = fetch(req).then(res => {
      if (res && res.ok && res.type === 'basic') c.put(req, res.clone());
      return res;
    }).catch(() => null);
    if (hit) { e.waitUntil(net); return hit; }
    const res = await net;
    if (res) return res;
    if (req.mode === 'navigate') return (await c.match('./IronLog.html')) || Response.error();
    return Response.error();
  }));
});
