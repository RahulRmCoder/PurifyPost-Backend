require('dotenv').config();
const { analyzeToxicity } = require('./utils/toxicity');
const { rewriteText } = require('./utils/rewriteText');

const testUtilities = async () => {
  console.log('🧪 Testing Utility Functions...\n');

  // Test 1: Toxicity Analysis
  console.log('Test 1: Toxicity Analysis');
  const toxicText = 'You are stupid and I hate this';
  const toxicityResult = await analyzeToxicity(toxicText);
  console.log('Input:', toxicText);
  console.log('Result:', JSON.stringify(toxicityResult, null, 2));
  console.log('\n---\n');

  // Test 2: Text Rewriting
  console.log('Test 2: Text Rewriting');
  const originalText = 'hey whats up bro';
  const rewriteResult = await rewriteText(originalText, 'professional');
  console.log('Input:', originalText);
  console.log('Style: professional');
  console.log('Result:', rewriteResult.rewrittenText);
  console.log('\n---\n');

  console.log('✅ All utility tests completed!');
};

testUtilities();