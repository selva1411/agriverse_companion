// Simple test to verify AI service functionality
import aiService from './aiService';

// Test function to check if categorization works
async function testAIService() {
  console.log('🧪 Testing AI Service Categorization...\n');
  
  const testQueries = [
    "When should I irrigate my wheat crop?",
    "What's the best time to harvest rice?",
    "Current cotton market prices and trends",
    "How to prevent pest attacks naturally?",
    "Best fertilizers for sugarcane growth",
    "Weather forecast for farming operations",
    "Tell me about farming in general",
    "I need help with my tomatoes"
  ];

  for (const query of testQueries) {
    console.log(`📝 Query: "${query}"`);
    try {
      const response = await aiService.getFarmingAdvice(query);
      console.log(`✅ Category: ${response.sources?.[0] || 'General'}`);
      console.log(`💬 Response preview: ${response.response.substring(0, 100)}...`);
      console.log(`🎯 Confidence: ${(response.confidence * 100).toFixed(0)}%\n`);
    } catch (error) {
      console.log(`❌ Error: ${error}\n`);
    }
  }
}

// Run the test
testAIService();