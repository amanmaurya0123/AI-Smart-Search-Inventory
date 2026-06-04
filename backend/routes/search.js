const express = require('express');
const router = express.Router();
const Item = require('../models/Item');
const { generateEmbedding, findMostSimilar } = require('../utils/embeddings');

/**
 * POST /api/search
 * Search for items using semantic similarity
 * Request body: { query: string, category?: string, limit?: number, minSimilarity?: number }
 */
router.post('/', async (req, res) => {
  try {
    const { query, category, limit = 10, minSimilarity = 0.1 } = req.body;

    if (!query || typeof query !== 'string' || query.trim() === '') {
      return res.status(400).json({ error: 'Query is required' });
    }

    const cleanQuery = query.trim();
    const parsedLimit = parseInt(limit);
    const parsedMinSimilarity = parseFloat(minSimilarity);

    if (isNaN(parsedLimit) || parsedLimit <= 0) {
      return res.status(400).json({ error: 'Limit must be a positive integer' });
    }
    if (isNaN(parsedMinSimilarity)) {
      return res.status(400).json({ error: 'minSimilarity must be a valid number' });
    }

    // Generate embedding for the search query
    const queryEmbedding = await generateEmbedding(cleanQuery);

    // Build database query
    const dbQuery = {};
    if (category && typeof category === 'string' && category.trim() !== '') {
      dbQuery.category = category.trim();
    }

    // Get items from database (optimized to filter by category at DB level)
    const items = await Item.find(dbQuery);

    if (items.length === 0) {
      return res.json({ 
        results: [], 
        message: category ? `No items found in category: ${category}` : 'No items found in inventory' 
      });
    }

    // Find most similar items using hybrid search
    const similarItems = findMostSimilar(queryEmbedding, items, parsedLimit, cleanQuery);

    // Filter out items with very low similarity scores
    const filteredResults = similarItems.filter(item => item.similarity >= parsedMinSimilarity);

    res.json({
      results: filteredResults,
      query: cleanQuery,
      category: category ? category.trim() : null,
      totalResults: filteredResults.length,
      searchedItems: items.length
    });

  } catch (error) {
    console.error('Search error:', error.message);
    console.error('Search error stack:', error.stack);
    res.status(500).json({ error: 'Failed to perform search', details: error.message });
  }
});

/**
 * GET /api/search/categories
 * Get all available categories
 */
router.get('/categories', async (req, res) => {
  try {
    const categories = await Item.distinct('category');
    res.json({ categories });
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

/**
 * POST /api/search/category
 * Search within a specific category (backward compatibility)
 * Request body: { query: string, category: string, limit?: number }
 */
router.post('/category', async (req, res) => {
  try {
    const { query, category, limit = 10 } = req.body;

    if (!query || query.trim() === '') {
      return res.status(400).json({ error: 'Query is required' });
    }

    if (!category || category.trim() === '') {
      return res.status(400).json({ error: 'Category is required' });
    }

    const cleanQuery = query.trim();
    const cleanCategory = category.trim();

    // Generate embedding for the search query
    const queryEmbedding = await generateEmbedding(cleanQuery);

    // Get items from specific category
    const items = await Item.find({ category: cleanCategory });

    if (items.length === 0) {
      return res.json({ 
        results: [], 
        message: `No items found in category: ${cleanCategory}` 
      });
    }

    // Find most similar items within the category
    const similarItems = findMostSimilar(queryEmbedding, items, limit, cleanQuery);

    // Filter out items with very low similarity scores
    const filteredResults = similarItems.filter(item => item.similarity > 0.1);

    res.json({
      results: filteredResults,
      query: cleanQuery,
      category: cleanCategory,
      totalResults: filteredResults.length,
      searchedItems: items.length
    });

  } catch (error) {
    console.error('Category search error:', error);
    res.status(500).json({ error: 'Failed to perform category search' });
  }
});

module.exports = router;
