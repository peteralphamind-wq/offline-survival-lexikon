// Schreibt fotos/liste.json neu: die Liste der Fotos, die der Service Worker offline speichert.
import fs from 'node:fs';
import { BILDER } from '../js/data.js';
const liste = [...new Set(BILDER.filter((b) => b.foto).map((b) => b.foto))].sort();
fs.writeFileSync(new URL('../fotos/liste.json', import.meta.url), JSON.stringify(liste, null, 2) + '\n');
console.log(`${liste.length} Fotos in fotos/liste.json`);
