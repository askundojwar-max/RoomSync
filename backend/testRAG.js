
const {
  retrieveRelevantKnowledge,
  buildKnowledgeContext
} = require('./services/ragService');

const query = 'My roommate is a night owl and I am an early bird. How can we manage sleep schedules and noise?';

console.log('\nRoomSync RAG Test');
console.log('=================');

console.log('\nSearch Query:');
console.log(query);

console.log('\nRetrieved Knowledge:');
console.log(retrieveRelevantKnowledge(query));

console.log('\nKnowledge Context for Gemini:');
console.log(buildKnowledgeContext(query));
