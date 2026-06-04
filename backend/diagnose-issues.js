const http = require('http');
require('dotenv').config();

async function diagnoseIssues() {
  console.log('🔍 Diagnosing Frontend & Backend Issues...\n');
  
  // Test 1: Check if backend is running
  console.log('📡 Testing Backend Connection...');
  try {
    const response = await fetch('http://localhost:3000/health');
    if (response.ok) {
      console.log('✅ Backend is responding');
    } else {
      console.log('❌ Backend not responding on port 3000');
      console.log('💡 Make sure backend is running: npm start');
    }
  } catch (error) {
    console.log('❌ Cannot connect to backend:', error.message);
  }
  
  // Test 2: Check frontend API calls
  console.log('\n🌐 Testing Frontend API Calls...');
  try {
    const testData = {
      query: "something for a rainy day",
      limit: 5
    };
    
    const response = await fetch('http://localhost:3000/api/search', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      'Accept': 'application/json'
      },
      body: JSON.stringify(testData)
    });
    
    if (response.ok) {
      const data = await response.json();
      console.log('✅ Frontend API call successful');
      console.log('📊 Response status:', response.status);
      
      if (data.results && data.results.length > 0) {
        console.log(`🎯 Found ${data.results.length} results`);
        data.results.forEach((item, index) => {
          console.log(`${index + 1}. ${item.name} (similarity: ${item.similarity?.toFixed(3)})`);
        });
      } else if (data.error) {
        console.log('❌ API returned error:', data.error);
        console.log('📋 Details:', data.details || 'No details provided');
      } else {
        console.log('⚠️ No results found');
      }
    } else {
      console.log('❌ Frontend API call failed');
      console.log('📊 Response status:', response.status);
      console.log('📋 Response text:', await response.text());
    }
  } catch (error) {
    console.log('❌ Frontend test failed:', error.message);
  }
  
  // Test 3: Check CORS issues
  console.log('\n🌍 Checking CORS Configuration...');
  try {
    const corsTest = await fetch('http://localhost:3000/api/items', {
      method: 'GET',
      headers: {
        'Origin': 'http://localhost:3000'
      }
    });
    
    console.log('📊 CORS Test Status:', corsTest.status);
    if (corsTest.ok) {
      console.log('✅ CORS appears to be working');
    } else {
      console.log('⚠️ Potential CORS issue detected');
    }
  } catch (error) {
    console.log('❌ CORS test failed:', error.message);
  }
  
  console.log('\n🎯 Summary:');
  console.log('- Backend Port: 3000');
  console.log('- Frontend Expected Port: 3001');
  console.log('- Check if ports are conflicting');
  console.log('- Verify MongoDB connection');
  console.log('- Check environment variables');
}

diagnoseIssues();
