require('dotenv').config();
const connectDB = require('./db/connect');
const mongoose = require('mongoose');

const testMongoDB = async () => {
  console.log('🧪 Testing MongoDB Atlas Connection...\n');

  try {
    // Test 1: Connection
    console.log('Test 1: Connecting to MongoDB Atlas...');
    await connectDB();
    console.log('✅ Connection successful!\n');

    // Test 2: Database Info
    console.log('Test 2: Database Information');
    console.log('- Database Name:', mongoose.connection.name);
    console.log('- Host:', mongoose.connection.host);
    console.log('- Port:', mongoose.connection.port);
    console.log('- Ready State:', mongoose.connection.readyState);
    console.log('✅ Database info retrieved!\n');

    // Test 3: List Collections
    console.log('Test 3: Listing Collections...');
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('- Collections:', collections.map(c => c.name).join(', '));
    console.log('✅ Collections listed!\n');

    // Test 4: Connection Stats
    console.log('Test 4: Connection Statistics');
    const stats = await mongoose.connection.db.stats();
    console.log('- Data Size:', (stats.dataSize / 1024 / 1024).toFixed(2), 'MB');
    console.log('- Storage Size:', (stats.storageSize / 1024 / 1024).toFixed(2), 'MB');
    console.log('- Indexes:', stats.indexes);
    console.log('- Collections:', stats.collections);
    console.log('✅ Stats retrieved!\n');

    console.log('🎉 All MongoDB tests passed!');
    process.exit(0);

  } catch (error) {
    console.error('❌ MongoDB Test Failed:', error.message);
    process.exit(1);
  }
};

testMongoDB();