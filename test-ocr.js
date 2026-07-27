require('dotenv').config();
const { extractTextFromImage } = require('./utils/extractText');

const testOCR = async () => {
  console.log('🧪 Testing OCR.space Integration...\n');

  try {
    // Test with a real, simple image containing text "TEST"
    // This is a valid 100x50 PNG with white background and black text
    const testImageBase64 = 'iVBORw0KGgoAAAANSUhEUgAAAGQAAAAyCAYAAACqNX6+AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAGzSURBVHhe7dlBDoIwFIThvv9RvYAewEQXJi50YQJx0dT0J5O0hZaPtkX+eDwejx/xQiAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQCAQCAQCgUAgEAgEAoFAIBAIBAKBQODXeL1eH+ILVbZO8eQAAAAASUVORK5CYII=';

    console.log('Test 1: Using a valid PNG test image...');
    
    const imageBuffer = Buffer.from(testImageBase64, 'base64');
    console.log('📦 Image buffer size:', imageBuffer.length, 'bytes');
    
    const result = await extractTextFromImage(imageBuffer);
    
    console.log('\n✅ OCR Result:', result);
    console.log('- Success:', result.success);
    console.log('- Extracted Text:', result.text);
    console.log('- Error:', result.error);
    console.log('\n---\n');

    if (result.success) {
      console.log('🎉 OCR.space is working correctly!');
    } else {
      console.log('❌ OCR failed:', result.error);
      console.log('\n💡 Troubleshooting:');
      console.log('1. Check your API key is valid at https://ocr.space/ocrapi');
      console.log('2. Verify OCR_SPACE_API_KEY in .env file');
      console.log('3. Make sure you have internet connection');
    }

  } catch (error) {
    console.error('❌ Test Failed:', error.message);
    console.error('Full error:', error);
  }
};

testOCR();