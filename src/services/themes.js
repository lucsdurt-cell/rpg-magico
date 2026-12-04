import {load,persist} from './preferences.js';
export const themes=Object.freeze({
  "arcane": {
    "label": "Arcano neutro",
    "bg": "#0b0e16",
    "secondary": "#121722",
    "surface": "#1a2030",
    "raised": "#222a3b",
    "gold": "#c5a46d",
    "accent": "#e5c995",
    "house": "#ae90dc",
    "line": "#343747",
    "control": "#727890",
    "fill": "#876630"
  },
  "gryffindor": {
    "label": "Grifinória",
    "bg": "#180d12",
    "secondary": "#271218",
    "surface": "#391c24",
    "raised": "#4b2630",
    "gold": "#c9a25a",
    "accent": "#f0ce85",
    "house": "#d57578",
    "line": "#69404a",
    "control": "#a07880",
    "fill": "#815b28"
  },
  "ravenclaw": {
    "label": "Corvinal",
    "bg": "#0b1322",
    "secondary": "#111e32",
    "surface": "#192d47",
    "raised": "#243c5b",
    "gold": "#bb956f",
    "accent": "#f0c99e",
    "house": "#83b1ed",
    "line": "#415675",
    "control": "#8095b5",
    "fill": "#785534"
  },
  "hufflepuff": {
    "label": "Lufa-Lufa",
    "bg": "#17130b",
    "secondary": "#241d10",
    "surface": "#342b17",
    "raised": "#483b20",
    "gold": "#d4b04a",
    "accent": "#ffe099",
    "house": "#e1bd58",
    "line": "#645435",
    "control": "#9d8a61",
    "fill": "#795d1b"
  },
  "slytherin": {
    "label": "Sonserina",
    "bg": "#091712",
    "secondary": "#10251c",
    "surface": "#19382a",
    "raised": "#254936",
    "gold": "#a9bdb3",
    "accent": "#e2ece6",
    "house": "#80c49b",
    "line": "#406a54",
    "control": "#789e89",
    "fill": "#386346"
  }
});
export function themeName(key){return (themes[key]||themes.arcane).label}
export function applyPreferences(doc,p){const root=doc.documentElement;root.dataset.theme=Object.hasOwn(themes,p.theme)?p.theme:'arcane';root.dataset.contrast=String(p.contrast);root.dataset.motion=String(p.motion);root.dataset.profile=p.profile;root.style.setProperty('--body',p.font+'px');doc.querySelector('meta[name=theme-color]')?.setAttribute('content',themes[root.dataset.theme].bg)}
export function restorePreferences(win){let storage;try{storage=win.localStorage}catch{}return load(storage)}
export function saveTheme(win,key){let storage;try{storage=win.localStorage}catch{}const p={...load(storage),theme:Object.hasOwn(themes,key)?key:'arcane'};const saved=persist(storage,p);applyPreferences(win.document,p);return {p,saved}}
