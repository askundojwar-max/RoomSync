
const accommodationKnowledge = require('../knowledge/accommodationKnowledge');

// Retrieve relevant knowledge using keyword matching
const retrieveRelevantKnowledge = (query, limit = 4) => {
  const normalizedQuery = query.toLowerCase();

  const stopWords = [
  'the', 'and', 'for', 'are', 'you', 'your',
  'can', 'how', 'what', 'when', 'where',
  'why', 'who', 'with', 'from', 'that',
  'this', 'have', 'has', 'had', 'was',
  'were', 'is', 'am', 'my', 'our', 'their',
  'they', 'them', 'then', 'but', 'not',
  'about', 'into', 'should'
];

const queryWords = normalizedQuery
  .split(/[^a-z0-9]+/)
  .filter(word => word.length > 2 && !stopWords.includes(word));

  const scoredKnowledge = accommodationKnowledge.map(item => {
    let score = 0;

    // Match query words against knowledge keywords
    item.keywords.forEach(keyword => {
      const normalizedKeyword = keyword.toLowerCase();

      if (normalizedQuery.includes(normalizedKeyword)) {
        score += 3;
      }

      if (queryWords.includes(normalizedKeyword)) {
        score += 2;
      }
    });

    // Match query words against knowledge content
    const content = item.content.toLowerCase();

    queryWords.forEach(word => {
      if (content.includes(word)) {
        score += 1;
      }
    });

    return {
      ...item,
      score
    };
  });

  return scoredKnowledge
  .filter(item => item.score >= 6)
  .sort((a, b) => b.score - a.score)
  .slice(0, limit)
    .map(item => ({
      category: item.category,
      content: item.content,
      relevanceScore: item.score
    }));
};

// Prepare retrieved knowledge as context for Gemini
const buildKnowledgeContext = (query) => {
  const results = retrieveRelevantKnowledge(query);

  if (results.length === 0) {
    return 'No directly relevant accommodation guidelines were found in the RoomSync knowledge base.';
  }

  return results
    .map((item, index) => (
      `${index + 1}. ${item.category}: ${item.content}`
    ))
    .join('\n\n');
};

module.exports = {
  retrieveRelevantKnowledge,
  buildKnowledgeContext
};
