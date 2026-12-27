import test from 'node:test';
import assert from 'node:assert/strict';
import { findSkills, keywordMatch } from './matcher.js';
import { parseAnalysis } from './ai.js';

test('java is not found inside javascript', () => {
  assert.deepEqual(findSkills('I write JavaScript'), ['javascript']);
});

test('scores matched and missing skills', () => {
  const r = keywordMatch('React and Node.js developer', 'Need React, Node and Docker');
  assert.equal(r.score, 67);
  assert.deepEqual(r.missing, ['docker']);
});

test('no known skills gives no score', () => {
  assert.equal(keywordMatch('hello', 'we sell shoes').score, null);
});

test('AI score is kept between 0 and 100', () => {
  assert.equal(parseAnalysis('{"score": 140}').score, 100);
  assert.throws(() => parseAnalysis('{"matched": []}'));
});
