const { generateEmbedding, findMostSimilar } = require('./utils/embeddings');
const Item = require('./models/Item');
require('dotenv').config();

async function debugSearchDetailed() {
  try {
    console.log('🔍 Detailed search debug...');
    
    // Test 1: Generate embedding
    console.log('\n🧪 Testing embedding generation...');
    const query = "something for a rainy day";
    console.log('- Query:', query);
    
    const queryEmbedding = await generateEmbedding(query);
    console.log('✅ Embedding generated:', queryEmbedding.length, 'dimensions');
    
    // Test 2: Get items from database
    console.log('\n📊 Testing database query...');
    const items = await Item.find({});
    console.log('✅ Found items:', items.length);
    
    if (items.length === 0) {
      console.log('❌ No items in database');
      return;
    }
    
    // Test 3: Check item embeddings
    console.log('\n🔍 Checking item embeddings...');
    const firstItem = items[0];
    console.log('- First item:', firstItem.name);
    console.log('- Has embedding:', !!firstItem.embedding);
    console.log('- Embedding length:', firstItem.embedding?.length || 0);
    
    // Test 4: Test similarity calculation
    console.log('\n🎯 Testing similarity calculation...');
    try {
      const similarItems = findMostSimilar(queryEmbedding, items, 5);
      console.log('✅ Similarity calculation successful');
      console.log('- Found similar items:', similarItems.length);
      
      similarItems.forEach((item, index) => {
        console.log(`${index + 1}. ${item.name} (similarity: ${item.similarity?.toFixed(3)})`);
      });
      
    } catch (similarityError) {
      console.error('❌ Similarity calculation failed:', similarityError.message);
      console.error('Stack:', similarityError.stack);
    }
    
  } catch (error) {
    console.error('❌ Debug failed:', error.message);
    console.error('Stack:', error.stack);
  }
}

debugSearchDetailed();
