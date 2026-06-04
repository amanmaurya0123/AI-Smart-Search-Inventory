const { CohereClient } = require('cohere-ai');

// Set CO_API_KEY from COHERE_API_KEY to avoid duplication
process.env.CO_API_KEY = process.env.COHERE_API_KEY;

// Simple fallback embedding function
const generateSimpleEmbedding = (text) => {
  const embedding = new Array(1024).fill(0);
  const words = text.toLowerCase().split(/\s+/);
  
  // Character frequency analysis
  const charFreq = {};
  for (const char of text) {
    charFreq[char] = (charFreq[char] || 0) + 1;
  }
  
  // Populate embedding with semantic features
  let index = 0;
  
  // Character features
  for (let i = 0; i < 100 && index < 1024; i++) {
    const char = String.fromCharCode(97 + (i % 26));
    embedding[index++] = (charFreq[char] || 0) / text.length;
  }
  
  // Word features
  for (let i = 0; i < 200 && index < 1024; i++) {
    if (i < words.length) {
      embedding[index++] = words[i].length / 20;
    } else {
      embedding[index++] = 0;
    }
  }
  
  // Fill remaining with normalized text features
  const avgWordLength = words.reduce((sum, word) => sum + word.length, 0) / words.length;
  while (index < 1024) {
    embedding[index++] = avgWordLength / 10;
  }
  
  // Normalize entire vector
  const magnitude = Math.sqrt(embedding.reduce((sum, val) => sum + val * val, 0));
  return embedding.map(val => val / magnitude);
};

const cosineSimilarity = (vecA, vecB) => {
  if (vecA.length !== vecB.length) {
    throw new Error('Vectors must be of same length');
  }

  let dotProduct = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < vecA.length; i++) {
    dotProduct += vecA[i] * vecB[i];
    normA += vecA[i] * vecA[i];
    normB += vecB[i] * vecB[i];
  }

  normA = Math.sqrt(normA);
  normB = Math.sqrt(normB);

  if (normA === 0 || normB === 0) {
    return 0;
  }

  return dotProduct / (normA * normB);
};

// Initialize Cohere client
const cohere = new CohereClient({
  token: process.env.COHERE_API_KEY,
});

const generateEmbedding = async (text) => {
  try {
    const response = await cohere.embed({
      texts: [text],
      model: 'embed-english-v3.0',
      inputType: 'search_document'
    });
    
    return response.embeddings[0];
  } catch (error) {
    console.error('Error with Cohere API:', error.message);
    // Fallback to simple embedding
    return await generateSimpleEmbedding(text);
  }
};

const calculateKeywordScore = (query, item) => {
  if (!query) return 0;
  const cleanQuery = query.toLowerCase().trim();
  const queryWords = cleanQuery.split(/[\s,.-]+/).filter(w => w.length > 1);
  if (queryWords.length === 0) return 0;

  const name = (item.name || '').toLowerCase();
  const description = (item.description || '').toLowerCase();
  const category = (item.category || '').toLowerCase();

  let score = 0;
  let matches = 0;

  for (const word of queryWords) {
    let matched = false;
    
    if (name.includes(word)) {
      if (name === word || name.startsWith(word + ' ') || name.includes(' ' + word)) {
        score += 1.0;
      } else {
        score += 0.6;
      }
      matched = true;
    }
    
    if (category.includes(word)) {
      score += 0.4;
      matched = true;
    }
    
    if (description.includes(word)) {
      score += 0.2;
      matched = true;
    }

    if (matched) {
      matches++;
    }
  }

  if (matches === 0) return 0;

  const matchRatio = matches / queryWords.length;
  const avgScore = score / queryWords.length;

  return Math.min(1.0, (avgScore * 0.6) + (matchRatio * 0.4));
};

const findMostSimilar = (queryEmbedding, items, limit = 10, queryText = '') => {
  // Calculate similarity scores for all items
  const itemsWithSimilarity = items.map(item => {
    const vectorSimilarity = cosineSimilarity(queryEmbedding, item.embedding);
    const keywordScore = queryText ? calculateKeywordScore(queryText, item) : 0;
    
    // Blend vector similarity (70%) and keyword score (30%)
    const similarity = queryText
      ? (vectorSimilarity * 0.7) + (keywordScore * 0.3)
      : vectorSimilarity;

    return {
      ...item.toObject(),
      vectorSimilarity: parseFloat(vectorSimilarity.toFixed(4)),
      keywordScore: parseFloat(keywordScore.toFixed(4)),
      similarity: parseFloat(similarity.toFixed(4))
    };
  });

  // Sort by similarity score (highest first)
  itemsWithSimilarity.sort((a, b) => b.similarity - a.similarity);

  // Return top results
  return itemsWithSimilarity.slice(0, limit);
};

module.exports = {
  generateEmbedding,
  cosineSimilarity,
  findMostSimilar,
  calculateKeywordScore
};
