// Run: node tests/test_today.js
const fs = require('fs'), assert = require('assert'), path = require('path');
const src = fs.readFileSync(path.join(__dirname, '..', 'app.js'), 'utf8');
const m = src.match(/const today=\(\)=>\{[^}]+\};/);
assert(m, 'today() not found');
assert(!m[0].includes('toISOString'), 'today() must use local date, not UTC');
const today = eval('(' + m[0].replace('const today=', '').replace(/;$/, '') + ')');
const d = new Date();
const expected = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
assert.strictEqual(today(), expected);
console.log('pomodoro local-day: ok');
