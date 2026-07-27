const axios = require('axios');

const extractTextFromImage = async (imageBuffer, mimeType = 'image/png') => {
  try {
    console.log('🔍 Starting OCR extraction with OCR.space...');

    const apiKey = process.env.OCR_SPACE_API_KEY;
    
    if (!apiKey) {
      throw new Error('OCR_SPACE_API_KEY is not defined');
    }

    // Detect file type from mime type
    let fileType = 'PNG';
    if (mimeType.includes('jpeg') || mimeType.includes('jpg')) {
      fileType = 'JPG';
    } else if (mimeType.includes('webp')) {
      fileType = 'WEBP';
    } else if (mimeType.includes('gif')) {
      fileType = 'GIF';
    }

    // Convert buffer to base64 WITH proper data URI prefix
    const base64Image = imageBuffer.toString('base64');
    const dataUri = `data:${mimeType};base64,${base64Image}`;

    console.log('📸 Image size:', imageBuffer.length, 'bytes');
    console.log('📄 File type:', fileType);
    console.log('🔑 Using API key:', apiKey.substring(0, 8) + '...');

    // Call OCR.space API with FormData format
    const formData = new URLSearchParams();
    formData.append('base64Image', dataUri);
    formData.append('language', 'eng');
    formData.append('isOverlayRequired', 'false');
    formData.append('detectOrientation', 'true');
    formData.append('scale', 'true');
    formData.append('OCREngine', '2');
    formData.append('filetype', fileType); // ✅ DYNAMIC FILE TYPE

    const response = await axios.post(
      'https://api.ocr.space/parse/image',
      formData.toString(),
      {
        headers: {
          'apikey': apiKey,
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        timeout: 30000 // 30 seconds
      }
    );

    console.log('📡 OCR.space response status:', response.status);

    if (response.data.IsErroredOnProcessing) {
      const errorMsg = response.data.ErrorMessage?.[0] || 'OCR processing failed';
      console.error('❌ OCR.space error:', errorMsg);
      return {
        success: false,
        text: '',
        error: errorMsg
      };
    }

    if (!response.data.ParsedResults || response.data.ParsedResults.length === 0) {
      return {
        success: false,
        text: '',
        error: 'No text detected in image'
      };
    }

    const extractedText = response.data.ParsedResults[0].ParsedText?.trim();

    if (!extractedText) {
      return {
        success: false,
        text: '',
        error: 'No text found in image'
      };
    }

    console.log('✅ OCR extraction successful');
    console.log('📝 Extracted text length:', extractedText.length);
    console.log('📄 Text preview:', extractedText.substring(0, 100));

    return {
      success: true,
      text: extractedText,
      error: null
    };

  } catch (error) {
    console.error('❌ OCR Error:', error.message);
    if (error.response) {
      console.error('Response data:', error.response.data);
      console.error('Response status:', error.response.status);
    }

    return {
      success: false,
      text: '',
      error: error.message
    };
  }
};

module.exports = { extractTextFromImage };