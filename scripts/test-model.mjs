// Sanity checks for the JS model engine and the audit arithmetic.
// Run: npm test
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { createModel } from '../src/lib/model.js';
import { parseCSV, detectColumns, classifyRows, summarise, exportCSV } from '../src/lib/audit.js';

const model = createModel(JSON.parse(readFileSync('public/model.json', 'utf8')));

const cases = [
  ['Ayesha Khan', 'Female'], ['MUHAMMAD BILAL', 'Male'], ['Zainab Fatima', 'Female'], ['Usman Tariq', 'Male'],
  ['Sana Bibi', 'Female'], ['Hamza Ali', 'Male'], ['Mahnoor Butt', 'Female'], ['Farhan Baloch', 'Male'],
  ['Rukhsana Parveen W/O Imran Khan', 'Female'], ['Ali Raza S/O Ghulam Rasool', 'Male'], ['Hira D/O Javed Iqbal', 'Female'],
];
let ok = 0;
for (const [name, want] of cases) {
  const p = model.predict(name, { explain: true });
  const pass = p.label === want;
  ok += pass;
  console.log(`${pass ? 'ok ' : 'XX '} ${name.padEnd(34)} ${p.label.padEnd(7)} p(woman)=${p.pFemale.toFixed(3)} [${p.source}] ${p.parts.slice(0, 3).map((x) => x.display + '→' + x.towards[0]).join(' ')}`);
}
assert.equal(ok, cases.length, 'some known names were misread');
assert.equal(model.predict('   '), null);

const csv = 'SR,"Full Name",City,Salary\n1,"Khan, Ayesha",Lahore,"50,000"\n2,Bilal Ahmed,Karachi,70000\n';
const parsed = parseCSV(csv);
assert.deepEqual(parsed.headers, ['SR', 'Full Name', 'City', 'Salary']);
assert.equal(parsed.rows[0][1], 'Khan, Ayesha');

for (const f of ['sunehri-microfinance-loans', 'scholarship-applicants', 'garment-factory-payroll']) {
  const data = parseCSV(readFileSync(`public/samples/${f}.csv`, 'utf8'));
  const cols = detectColumns(data);
  const preds = await classifyRows(data.rows, cols.nameCol, model);
  const s = summarise({ rows: data.rows, preds, threshold: 0.8, reviews: {}, groupCol: cols.groupCols[0], numCol: cols.numericCols[0] });
  const o = s.overall;
  assert.ok(o.low <= o.share && o.share <= o.high, 'point estimate must sit inside the range');
  console.log(`\n${f}: name col "${data.headers[cols.nameCol]}", group "${data.headers[cols.groupCols[0]]}", numeric "${data.headers[cols.numericCols[0]]}"`);
  console.log(`  rows ${data.rows.length}  women ${o.women}  men ${o.men}  unsure ${o.unsure}  share ${(o.share * 100).toFixed(1)}% (${(o.low * 100).toFixed(1)}–${(o.high * 100).toFixed(1)}%)`);
  console.log(`  median women ${s.numeric.womenMedian} vs men ${s.numeric.menMedian}  per100 ${s.numeric.perHundred.toFixed(0)}`);
  assert.ok(exportCSV({ headers: data.headers, rows: data.rows, preds, statuses: s.statuses }).split('\r\n').length === data.rows.length + 1);
}
console.log('\nAll checks passed.');
