const { generateEmbedding } = require('./utils/embeddings');
const Item = require('./models/Item');
require('dotenv').config();

async function debugSearch() {
  try {
    console.log('🔍 Debugging search functionality...');
    
    // Test 1: Check environment variables
    console.log('📋 Environment check:');
    console.log('- COHERE_API_KEY:', process.env.COHERE_API_KEY ? '✅ Set' : '❌ Missing');
    console.log('- MONGODB_URI:', process.env.MONGODB_URI ? '✅ Set' : '❌ Missing');
    
    // Test 2: Test embedding generation
    console.log('\n🧪 Testing embedding generation...');
    const testText = "something for a rainy day";
    console.log('- Input text:', testText);
    
    try {
      const embedding = await generateEmbedding(testText);
      console.log('✅ Embedding generated successfully');
      console.log('- Dimensions:', embedding.length);
      console.log('- Sample values:', embedding.slice(0, 3));
    } catch (embedError) {
      console.error('❌ Embedding generation failed:', embedError.message);
      return;
    }
    
    // Test 3: Test database connection
    console.log('\n🗄️ Testing database connection...');
    try {
      const mongoose = require('mongoose');
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✅ MongoDB connected');
      
      // Test 4: Check if items exist
      const itemsCount = await Item.countDocuments();
      console.log('📊 Items in database:', itemsCount);
      
      if (itemsCount === 0) {
        console.log('⚠️ No items found. You may need to seed the database:');
        console.log('   node scripts/seedData.js');
      } else {
        // Test 5: Test search functionality
        console.log('\n🔍 Testing search...');
        const items = await Item.find({});
        console.log('✅ Found items:', items.length);
        
        // Test with first item
        if (items.length > 0) {
          const firstItem = items[0];
          console.log('- Sample item:', firstItem.name);
          
          if (firstItem.embedding && firstItem.embedding.length > 0) {
            console.log('✅ Item has embedding:', firstItem.embedding.length, 'dimensions');
          } else {
            console.log('⚠️ Item missing embedding - need to update items');
          }
        }
      }
      
      await mongoose.disconnect();
    } catch (dbError) {
      console.error('❌ Database error:', dbError.message);
    }
    
  } catch (error) {
    console.error('❌ Debug script failed:', error.message);
  }
}

debugSearch();
