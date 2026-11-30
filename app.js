// GTA VI Shymkent Menu - Unhinged Edition

const SHYMKENT = [69.60042, 42.30988]; // lon, lat

// Simple Web Audio UI sounds (no copyrighted GTA audio)
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playClick() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.value = 800;
  osc.type = 'square';
  gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.08);
}

function playSelect() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.setValueAtTime(400, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(900, audioCtx.currentTime + 0.1);
  osc.type = 'triangle';
  gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.15);
}

function playZoom() {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.frequency.setValueAtTime(200, audioCtx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(120, audioCtx.currentTime + 0.2);
  osc.type = 'sawtooth';
  gain.gain.setValueAtTime(0.04, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.25);
}

function playWhoosh() {
  const bufferSize = audioCtx.sampleRate * 0.3;
  const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.3));
  }
  const noise = audioCtx.createBufferSource();
  noise.buffer = buffer;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 800;
  const gain = audioCtx.createGain();
  noise.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);
  gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
  noise.start();
}

// DOM
const mainMenu = document.getElementById('main-menu');
const mapScreen = document.getElementById('map-screen');
const menuItems = document.querySelectorAll('.menu-item');
const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab-content');

let map = null;
let playerMarker = null;
let is3D = false;
let lastZoom = 12;

// Menu navigation
menuItems.forEach(item => {
  item.addEventListener('click', () => {
    playSelect();
    menuItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');

    const action = item.dataset.action;
    if (action === 'map') {
      openMap();
    } else {
      // Fake other menus for now
      alert(`Opening ${action.toUpperCase()}... (demo only, Map is the real party)`);
    }
  });
});

function openMap() {
  playWhoosh();
  mainMenu.classList.remove('active');
  setTimeout(() => {
    mapScreen.classList.add('active');
    initMap();
  }, 300);
}

function closeMap() {
  playClick();
  mapScreen.classList.remove('active');
  setTimeout(() => {
    mainMenu.classList.add('active');
  }, 300);
}

// Tabs
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    playClick();
    const target = tab.dataset.tab;
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    tabContents.forEach(c => c.classList.remove('active'));
    document.getElementById(`tab-${target}`).classList.add('active');

    if (target === 'map' && map) {
      setTimeout(() => map.resize(), 50);
    }
  });
});

// Map init
function initMap() {
  if (map) {
    map.resize();
    return;
  }

  map = new maplibregl.Map({
    container: 'map',
    style: 'https://tiles.openfreemap.org/styles/dark',
    center: SHYMKENT,
    zoom: 12,
    pitch: 0,
    bearing: 0,
    attributionControl: true
  });

  map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
  map.addControl(new maplibregl.ScaleControl(), 'bottom-left');

  map.on('load', () => {
    // Player marker
    const el = document.createElement('div');
    el.className = 'player-marker';
    playerMarker = new maplibregl.Marker({ element: el })
      .setLngLat(SHYMKENT)
      .setPopup(new maplibregl.Popup().setHTML('<strong>YOU</strong><br>Shymkent Operator'))
      .addTo(map);

    // Some POIs around Shymkent
    const pois = [
      { coords: [69.590, 42.320], name: 'Central Market', type: 'shop' },
      { coords: [69.610, 42.300], name: 'Train Station', type: 'transport' },
      { coords: [69.580, 42.315], name: 'Docks / River', type: 'mission' },
      { coords: [69.620, 42.290], name: 'Industrial Zone', type: 'mission' },
      { coords: [69.595, 42.335], name: 'Airport Approach', type: 'air' },
      { coords: [69.570, 42.295], name: 'Safehouse', type: 'home' },
      { coords: [69.640, 42.310], name: 'Gas Station', type: 'fuel' }
    ];

    pois.forEach(poi => {
      const m = document.createElement('div');
      m.className = 'poi-marker';
      new maplibregl.Marker({ element: m })
        .setLngLat(poi.coords)
        .setPopup(new maplibregl.Popup().setHTML(`<strong>${poi.name}</strong>`))
        .addTo(map);
    });

    // Destination marker example
    const destEl = document.createElement('div');
    destEl.className = 'destination-marker';
    new maplibregl.Marker({ element: destEl, anchor: 'bottom' })
      .setLngLat([69.585, 42.305])
      .setPopup(new maplibregl.Popup().setHTML('<strong>DESTINATION</strong><br>Get in the sea plane'))
      .addTo(map);
  });

  // Zoom sound
  map.on('zoom', () => {
    const z = map.getZoom();
    if (Math.abs(z - lastZoom) > 0.3) {
      playZoom();
      lastZoom = z;
    }
  });

  // Click sound on map
  map.on('click', () => playClick());
}

// Controls
document.getElementById('recenter-btn')?.addEventListener('click', () => {
  playClick();
  if (map) {
    map.flyTo({ center: SHYMKENT, zoom: 13, pitch: is3D ? 60 : 0, duration: 1200 });
  }
});

document.getElementById('view-2d')?.addEventListener('click', () => {
  playClick();
  is3D = false;
  document.getElementById('view-2d').classList.add('active');
  document.getElementById('view-3d').classList.remove('active');
  if (map) map.easeTo({ pitch: 0, bearing: 0, duration: 800 });
});

document.getElementById('view-3d')?.addEventListener('click', () => {
  playClick();
  is3D = true;
  document.getElementById('view-3d').classList.add('active');
  document.getElementById('view-2d').classList.remove('active');
  if (map) map.easeTo({ pitch: 60, bearing: -20, duration: 800 });
});

document.getElementById('add-marker')?.addEventListener('click', () => {
  playSelect();
  if (!map) return;
  const center = map.getCenter();
  const el = document.createElement('div');
  el.className = 'poi-marker';
  el.style.background = '#fbbf24';
  new maplibregl.Marker({ element: el })
    .setLngLat([center.lng, center.lat])
    .setPopup(new maplibregl.Popup().setHTML('<strong>Custom Marker</strong><br>Dropped by you'))
    .addTo(map);
});

// Keyboard
document.addEventListener('keydown', (e) => {
  if (e.key === 'b' || e.key === 'B' || e.key === 'Escape') {
    if (mapScreen.classList.contains('active')) closeMap();
  }
  if (e.key === 't' || e.key === 'T') {
    document.getElementById('recenter-btn')?.click();
  }
  if (e.key === 'r' || e.key === 'R') {
    if (is3D) document.getElementById('view-2d')?.click();
    else document.getElementById('view-3d')?.click();
  }
});

// Resume audio on first interaction
document.body.addEventListener('click', () => {
  if (audioCtx.state === 'suspended') audioCtx.resume();
}, { once: true });

console.log('%c GTA VI SHYMKENT MENU LOADED ', 'background:#ff6b9d;color:#000;font-size:16px;padding:6px;');
console.log('Map powered by OpenFreeMap + MapLibre. Go cause some chaos.');
