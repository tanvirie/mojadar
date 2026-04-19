const fs = require('fs');
const path = require('path');
const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic();

const categories = [
  'Honey',
  'Gur',
  'Dates',
  'Fruits',
  'Chia Seed',
  'Honey Nuts',
  'Seed Mix',
  'Chui Jhal'
];

const categorizeProductImage = async (imagePath) => {
  try {
    // Read image file and convert to base64
    const imageBuffer = fs.readFileSync(imagePath);
    const base64Image = imageBuffer.toString('base64');
    const ext = path.extname(imagePath).toLowerCase();
    
    let mediaType = 'image/jpeg';
    if (ext === '.png') mediaType = 'image/png';
    if (ext === '.webp') mediaType = 'image/webp';
    
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image',
              source: {
                type: 'base64',
                media_type: mediaType,
                data: base64Image
              }
            },
            {
              type: 'text',
              text: `You are an expert food product categorizer. Analyze this food product image and categorize it into ONE of these categories: ${categories.join(', ')}.

Return ONLY a JSON response with this format:
{
  "category": "one of the categories",
  "confidence": 0.95,
  "reasoning": "brief explanation"
}

Be very specific and accurate. If the product is honey-based, use "Honey". If it's jaggery/molasses-based, use "Gur".`
            }
          ]
        }
      ]
    });
    
    const content = response.content[0].text;
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    
    if (!jsonMatch) {
      throw new Error('Could not parse AI response');
    }
    
    const result = JSON.parse(jsonMatch[0]);
    
    // Validate category
    if (!categories.includes(result.category)) {
      result.category = 'Honey'; // default to Honey if invalid
    }
    
    return {
      category: result.category,
      confidence: result.confidence || 0.8,
      reasoning: result.reasoning || 'AI analysis completed'
    };
  } catch (error) {
    console.error('AI Categorization Error:', error);
    return {
      category: 'Honey',
      confidence: 0.5,
      reasoning: 'Error in AI analysis, defaulting to Honey'
    };
  }
};

module.exports = {
  categorizeProductImage
};
