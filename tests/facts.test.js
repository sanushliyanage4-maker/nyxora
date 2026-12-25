/* Compares the numbers in data.js with NASA's planetary fact sheet, read on 25 December 2026:
   https://nssdc.gsfc.nasa.gov/planetary/factsheet/
   Run from the project folder with:  node tests/facts.test.js */
const fs = require('fs'), path = require('path'), test = require('node:test'), assert = require('node:assert');
const WORLDS = new Function(fs.readFileSync(path.join(__dirname, '../data.js'), 'utf8') + '; return WORLDS;')();
const ids = ['mercury', 'venus', 'earth', 'moon', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune', 'pluto'];
const NASA = {
  km: [4879, 12104, 12756, 3475, 6792, 142984, 120536, 51118, 49528, 2376],
  mass: [.330, 4.87, 5.97, .073, .642, 1898, 568, 86.8, 102, .0130],            // 10^24 kg
  g: [3.7, 8.9, 9.8, 1.6, 3.7, 23.1, 9.0, 8.7, 11.0, .6],
  tilt: [.034, 177.4, 23.4, 6.7, 25.2, 3.1, 26.7, 97.8, 28.3, 119.5],
  year: [88, 224.7, 365.2, 27.3, 687, 4331, 10747, 30589, 59800, 90560]
};
const compare = (name, key, ours, allowed, unit) => test(name, t => {
  let worst = [0, '']; ids.forEach((id, i) => { const a = ours(WORLDS.find(w => w.id === id)), b = NASA[key][i], off = unit === '%' ? Math.abs(a / b - 1) * 100 : Math.abs(a - b); if (off > worst[0]) worst = [off, id]; });
  t.diagnostic(`largest difference ${worst[0].toFixed(2)}${unit === '%' ? ' percent' : unit}${worst[1] ? ', for ' + worst[1] : ''}`); assert.ok(worst[0] <= allowed, `${worst[1]} is off by ${worst[0]}`);
});
compare('Diameters match NASA', 'km', w => w.km, .05, '%');
compare('Masses match NASA', 'mass', w => w.mass * 5.97, 1.5, '%');
compare('Gravity matches NASA', 'g', w => w.g, .05, ' m/s2');
compare('Axial tilts match NASA', 'tilt', w => w.tilt, .05, ' degrees');
compare('Year lengths match NASA', 'year', w => w.year, .1, '%');
