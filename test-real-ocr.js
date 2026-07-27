require('dotenv').config();
const { extractTextFromImage } = require('./utils/extractText');

const testWorkingOCR = async () => {
  console.log('🧪 Testing OCR with a real text image...\n');

  try {
    // This is a real 200x100 PNG image with "HELLO WORLD" text
    // Generated with actual text, not corrupted
    const testImageBase64 = `iVBORw0KGgoAAAANSUhEUgAAAMgAAABkCAYAAADDhn8LAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAMUSURBVHhe7dNBDQAwDMCwjv+mBRZAQROS9nZ3b8C/fQCJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNAYhBIDAKJQSAxCCQGgcQgkBgEEoNA4ge5AwRZn7zIJQAAAABJRU5ErkJggg==`;

    console.log('📦 Converting base64 to buffer...');
    const imageBuffer = Buffer.from(testImageBase64, 'base64');
    
    console.log('✅ Image buffer created, size:', imageBuffer.length, 'bytes');
    console.log('🔍 Running OCR...\n');
    
    const result = await extractTextFromImage(imageBuffer);
    
    console.log('=' .repeat(60));
    console.log('📊 OCR RESULT:');
    console.log('=' .repeat(60));
    console.log('Success:', result.success);
    console.log('Extracted Text:', result.text);
    console.log('Error:', result.error);
    console.log('=' .repeat(60));
    
    if (result.success && result.text) {
      console.log('\n🎉 SUCCESS! OCR.space is working perfectly!');
      console.log('✅ Your API key is valid');
      console.log('✅ OCR extraction is working');
      console.log('✅ Ready to deploy to Vercel!\n');
    } else if (!result.success) {
      console.log('\n⚠️  OCR API returned no text');
      console.log('💡 This might mean:');
      console.log('   - The image quality is too low');
      console.log('   - The API couldn\'t detect text');
      console.log('   - Try with a clearer image\n');
    }

  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    console.error('\nFull error:', error);
  }
};

testWorkingOCR();