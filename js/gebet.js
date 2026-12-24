// Gebetszeiten aus dem Sonnenstand, ohne Netz gerechnet.
// Verfahren: die üblichen astronomischen Formeln, wie sie auch die grossen Gebetszeiten-Rechner verwenden.

const rad = (g) => (g * Math.PI) / 180;
const grad = (r) => (r * 180) / Math.PI;
const sin = (g) => Math.sin(rad(g));
const cos = (g) => Math.cos(rad(g));
const tan = (g) => Math.tan(rad(g));
const fix = (a, b) => { const r = a - b * Math.floor(a / b); return r < 0 ? r + b : r; };

// Rechenweisen: Winkel der Sonne unter dem Horizont für Fadschr und Ischa.
export const WEISEN = {
  mwl: { name: 'Muslimische Weltliga', kurz: 'Fadschr 18°, Ischa 17°', fajr: 18, isha: 17 },
  diyanet: { name: 'Diyanet (Türkei)', kurz: 'Fadschr 18°, Ischa 17°, Dhuhr und Maghrib mit Zuschlag', fajr: 18, isha: 17, dhuhrPlus: 5, asrPlus: 4, maghribPlus: 7, sonnePlus: -7 },
  aegypten: { name: 'Ägypten', kurz: 'Fadschr 19,5°, Ischa 17,5°', fajr: 19.5, isha: 17.5 },
  karatschi: { name: 'Karatschi', kurz: 'Fadschr 18°, Ischa 18°', fajr: 18, isha: 18 },
  mekka: { name: 'Umm al-Qura (Mekka)', kurz: 'Fadschr 18,5°, Ischa 90 Minuten nach Maghrib', fajr: 18.5, ishaMin: 90 },
  isna: { name: 'Nordamerika (ISNA)', kurz: 'Fadschr 15°, Ischa 15°', fajr: 15, isha: 15 },
};

function julianisch(jahr, monat, tag) {
  if (monat <= 2) { jahr -= 1; monat += 12; }
  const a = Math.floor(jahr / 100);
  const b = 2 - a + Math.floor(a / 4);
  return Math.floor(365.25 * (jahr + 4716)) + Math.floor(30.6001 * (monat + 1)) + tag + b - 1524.5;
}

function sonne(jd) {
  const d = jd - 2451545.0;
  const g = fix(357.529 + 0.98560028 * d, 360);
  const q = fix(280.459 + 0.98564736 * d, 360);
  const l = fix(q + 1.915 * sin(g) + 0.020 * sin(2 * g), 360);
  const e = 23.439 - 0.00000036 * d;
  const ra = fix(grad(Math.atan2(cos(e) * sin(l), cos(l))) / 15, 24);
  return { neigung: grad(Math.asin(sin(e) * sin(l))), zeitgleichung: q / 15 - ra };
}

// Liefert die Zeiten eines Kalendertags als Date-Objekte (oder null, wo die Sonne den Winkel nicht erreicht).
// tag: { jahr, monat (1–12), tag }, ort: { lat, lon }, weise: Schlüssel aus WEISEN, asrHanafi: true für den doppelten Schatten.
export function gebetszeiten(tag, ort, weise = 'mwl', asrHanafi = false) {
  const w = WEISEN[weise] || WEISEN.mwl;
  const jd = julianisch(tag.jahr, tag.monat, tag.tag) - ort.lon / (15 * 24);
  const mittag = (t) => fix(12 - sonne(jd + t).zeitgleichung, 24);
  const winkelZeit = (winkel, t, davor) => {
    const n = sonne(jd + t).neigung;
    const x = (-sin(winkel) - sin(n) * sin(ort.lat)) / (cos(n) * cos(ort.lat));
    if (x < -1 || x > 1) return NaN;
    const dauer = grad(Math.acos(x)) / 15;
    return mittag(t) + (davor ? -dauer : dauer);
  };
  const asrZeit = (faktor, t) => {
    const n = sonne(jd + t).neigung;
    const winkel = -grad(Math.atan(1 / (faktor + tan(Math.abs(ort.lat - n)))));
    return winkelZeit(winkel, t, false);
  };

  // Stunden in Ortszeit der Sonne; zwei Durchgänge, weil sich die Sonne über den Tag etwas verschiebt.
  let z = { fajr: 5, auf: 6, dhuhr: 12, asr: 13, unter: 18, isha: 18 };
  for (let i = 0; i < 2; i++) {
    z = {
      fajr: winkelZeit(w.fajr, z.fajr / 24, true),
      auf: winkelZeit(0.833, z.auf / 24, true),
      dhuhr: mittag(z.dhuhr / 24),
      asr: asrZeit(asrHanafi ? 2 : 1, z.asr / 24),
      unter: winkelZeit(0.833, z.unter / 24, false),
      isha: w.ishaMin ? NaN : winkelZeit(w.isha, z.isha / 24, false),
    };
    // Nach dem ersten Durchgang mit Schätzwerten weiterrechnen, wo die Sonne den Winkel nicht erreicht.
    if (i === 0) for (const key of Object.keys(z)) if (Number.isNaN(z[key])) z[key] = { fajr: 5, auf: 6, dhuhr: 12, asr: 13, unter: 18, isha: 18 }[key];
  }

  // Hoher Norden im Sommer: Wird es nicht ganz dunkel, zählt ein Anteil der Nacht (Winkel durch 60).
  let angepasst = false;
  if (!Number.isNaN(z.auf) && !Number.isNaN(z.unter)) {
    const nacht = fix(z.auf - z.unter, 24);
    const fajrTeil = (w.fajr / 60) * nacht;
    if (Number.isNaN(z.fajr) || fix(z.auf - z.fajr, 24) > fajrTeil) { z.fajr = z.auf - fajrTeil; angepasst = true; }
    if (!w.ishaMin) {
      const ishaTeil = (w.isha / 60) * nacht;
      if (Number.isNaN(z.isha) || fix(z.isha - z.unter, 24) > ishaTeil) { z.isha = z.unter + ishaTeil; angepasst = true; }
    }
  }

  const maghrib = z.unter + (w.maghribPlus || 0) / 60;
  const aufgang = z.auf + (w.sonnePlus || 0) / 60;
  const dhuhr = z.dhuhr + (w.dhuhrPlus || 0) / 60;
  const isha = w.ishaMin ? maghrib + w.ishaMin / 60 : z.isha;

  const basis = Date.UTC(tag.jahr, tag.monat - 1, tag.tag);
  const alsDatum = (stunden) => (Number.isNaN(stunden) ? null : new Date(basis + (stunden - ort.lon / 15) * 3600000));
  return {
    fajr: alsDatum(z.fajr), aufgang: alsDatum(aufgang), dhuhr: alsDatum(dhuhr), asr: alsDatum(z.asr + (w.asrPlus || 0) / 60),
    maghrib: alsDatum(maghrib), isha: alsDatum(isha), angepasst,
  };
}
