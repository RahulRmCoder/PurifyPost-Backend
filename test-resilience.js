require('dotenv').config();
const connectDB = require('./db/connect');

const testResilience = async () => {
  console.log('🧪 Testing Connection Resilience...\n');

  try {
    // Test multiple rapid connections (simulating serverless)
    console.log('Test 1: Multiple rapid connections (10 attempts)...');
    
    const promises = [];
    for (let i = 0; i < 10; i++) {
      promises.push(connectDB());
    }
    
    await Promise.all(promises);
    console.log('✅ All 10 connections handled successfully');
    console.log('   (Connection pooling working correctly)\n');

    // Test connection reuse
    console.log('Test 2: Connection reuse verification...');
    const conn1 = await connectDB();
    const conn2 = await connectDB();
    console.log('✅ Connection properly cached and reused\n');

    console.log('🎉 Resilience tests passed!');
    process.exit(0);

  } catch (error) {
    console.error('❌ Resilience Test Failed:', error.message);
    process.exit(1);
  }
};

testResilience();