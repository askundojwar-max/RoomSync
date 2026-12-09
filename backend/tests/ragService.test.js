
const test = require('node:test');
const assert = require('node:assert/strict');

const {
  retrieveRelevantKnowledge,
  buildKnowledgeContext
} = require('../services/ragService');

test('retrieves budget planning guidelines', () => {
  const results = retrieveRelevantKnowledge('budget rent expenses');

  assert.ok(results.some(item => item.category === 'Budget Planning'));
});

test('retrieves cleaning responsibility guidelines', () => {
  const results = retrieveRelevantKnowledge('cleaning cleanliness hygiene');

  assert.ok(results.some(item => item.category === 'Cleaning Responsibilities'));
});

test('retrieves sleep and lifestyle guidelines', () => {
  const results = retrieveRelevantKnowledge('sleep night owl noise routine');

  assert.ok(results.some(item => item.category === 'Sleep and Lifestyle'));
});

test('retrieves food preference guidelines', () => {
  const results = retrieveRelevantKnowledge('food vegetarian cooking');

  assert.ok(results.some(item => item.category === 'Food Preferences'));
});

test('retrieves smoking policy guidelines', () => {
  const results = retrieveRelevantKnowledge('smoking cigarette smoker');

  assert.ok(results.some(item => item.category === 'Smoking Policies'));
});

test('retrieves pet policy guidelines', () => {
  const results = retrieveRelevantKnowledge('pets dog cat animals');

  assert.ok(results.some(item => item.category === 'Pet Policies'));
});

test('retrieves room sharing guidelines', () => {
  const results = retrieveRelevantKnowledge('room sharing privacy personal space');

  assert.ok(results.some(item => item.category === 'Room Sharing'));
});

test('retrieves communication and conflict guidelines', () => {
  const results = retrieveRelevantKnowledge('communication conflict arguments disagreement');

  assert.ok(results.some(item => item.category === 'Communication and Conflict Resolution'));
});

test('returns no results for unrelated queries', () => {
  const results = retrieveRelevantKnowledge('weather football programming');

  assert.equal(results.length, 0);
});

test('respects the requested result limit', () => {
  const results = retrieveRelevantKnowledge(
    'budget cleaning food lifestyle pets smoking room sharing',
    2
  );

  assert.ok(results.length <= 2);
});

test('builds readable knowledge context', () => {
  const context = buildKnowledgeContext('budget rent expenses');

  assert.match(context, /Budget Planning/);
  assert.match(context, /monthly rent budget/);
});

test('returns fallback context when no guidelines match', () => {
  const context = buildKnowledgeContext('weather football programming');

  assert.match(context, /No directly relevant accommodation guidelines/);
});
