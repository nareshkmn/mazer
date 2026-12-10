import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { result, selectRuns, averages } from './app.mjs';
const rows = JSON.parse(readFileSync(new URL('./data.json', import.meta.url)));
assert.equal(result({settlingMs:40,targetMs:40}), 'Pass');
assert.equal(selectRuns(rows, '', 'Pass').length, 4);
assert.deepEqual(averages(selectRuns(rows,'Nominal grid','')), [['Nominal grid',46.5]]);
assert.deepEqual(selectRuns(rows, 'Voltage sag','Review'), []);
console.log('Summary, threshold, combined filters and empty selection passed.');
