const { GoogleGenerativeAI } = require('@google/generative-ai');

module.exports = async function handler(req, res) {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request for CORS
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { problem, difficulty, count } = req.body;

    // Validate input
    if (!problem || !problem.trim()) {
      return res.status(400).json({ error: '問題を入力してください' });
    }

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

    const prompt = `以下の数学問題に基づいて、${count}つの類似問題を生成してください。
難易度は「${difficulty}」です（easy=易しい、same=同じ、hard=難しい）。

元の問題：
${problem}

各問題について以下の形式でJSON配列として出力してください：
[
  {
    "problem": "問題文",
    "explanation": "詳しい解説（解き方の手順と答えを含む）"
  }
]

JSONのみを出力し、他のテキストや説明は含めないでください。`;

    // Call Gemini API
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text().trim();

    // Parse response
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    
    if (!jsonMatch) {
      throw new Error('Invalid response format');
    }

    const problems = JSON.parse(jsonMatch[0]);

    return res.status(200).json({ success: true, problems });

  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ 
      error: 'エラーが発生しました。もう一度お試しください。',
      details: error.message 
    });
  }
};
