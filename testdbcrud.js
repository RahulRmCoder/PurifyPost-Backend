require('dotenv').config();
const connectDB = require('./db/connect');
const Comment = require('./models/Comment');

const testCRUD = async () => {
  console.log('🧪 Testing CRUD Operations...\n');

  try {
    await connectDB();

    // CREATE
    console.log('Test 1: CREATE - Adding a comment...');
    const newComment = await Comment.create({
      originalText: 'This is a test comment for MongoDB Atlas',
      toxicityScore: 25,
      sentiment: 'neutral',
      toxicWords: ['test'],
      categories: {
        hateSpeech: 0,
        bullying: 10,
        harassment: 0,
        spam: 15,
        profanity: 0
      },
      cleanRewrite: 'This is a sample comment for database testing'
    });
    console.log('✅ Comment created with ID:', newComment._id);
    console.log('- Original Text:', newComment.originalText);
    console.log('- Toxicity Score:', newComment.toxicityScore);
    console.log();

    // READ
    console.log('Test 2: READ - Fetching comment...');
    const foundComment = await Comment.findById(newComment._id);
    console.log('✅ Comment found:', foundComment.originalText);
    console.log();

    // UPDATE
    console.log('Test 3: UPDATE - Updating comment...');
    foundComment.cleanRewrite = 'Updated rewrite version';
    foundComment.toxicityScore = 20;
    await foundComment.save();
    console.log('✅ Comment updated');
    console.log('- New Toxicity Score:', foundComment.toxicityScore);
    console.log('- New Rewrite:', foundComment.cleanRewrite);
    console.log();

    // LIST
    console.log('Test 4: LIST - Fetching all comments...');
    const allComments = await Comment.find().limit(5);
    console.log('✅ Found', allComments.length, 'comment(s)');
    allComments.forEach((c, i) => {
      console.log(`  ${i + 1}. ${c.originalText.substring(0, 50)}... (Score: ${c.toxicityScore})`);
    });
    console.log();

    // STATISTICS
    console.log('Test 5: STATISTICS - Getting analytics...');
    const stats = await Comment.getStatistics();
    console.log('✅ Statistics:');
    console.log('- Total Comments:', stats.totalComments);
    console.log('- Average Toxicity:', stats.avgToxicity?.toFixed(2));
    console.log('- Max Toxicity:', stats.maxToxicity);
    console.log('- Min Toxicity:', stats.minToxicity);
    console.log();

    // DELETE
    console.log('Test 6: DELETE - Removing test comment...');
    await Comment.findByIdAndDelete(newComment._id);
    console.log('✅ Test comment deleted');
    console.log();

    console.log('🎉 All CRUD tests passed!');
    process.exit(0);

  } catch (error) {
    console.error('❌ CRUD Test Failed:', error.message);
    console.error(error);
    process.exit(1);
  }
};

testCRUD();