const { GoogleGenerativeAI } = require('@google/generative-ai');
const knowledgeBase = require('./kb');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

function findBestResponse(question) {
  const q = question.toLowerCase().trim();
  
  if (/^(hi|hello|hey|greetings|sup|yo)\b/i.test(q)) {
    return knowledgeBase.responses.greeting;
  }
  
  if (/\b(thank|thanks|appreciate|thx)\b/i.test(q)) {
    return knowledgeBase.responses.thanks;
  }
  
  if (/\b(bye|goodbye|see you|later|cya)\b/i.test(q)) {
    return knowledgeBase.responses.goodbye;
  }
  
  for (const [key, answer] of Object.entries(knowledgeBase.quickAnswers)) {
    if (q.includes(key)) {
      return answer;
    }
  }
  
  for (const feature of Object.values(knowledgeBase.features)) {
    for (const keyword of feature.userQuestion) {
      if (q.includes(keyword)) {
        return feature.response;
      }
    }
  }
  
  for (const workflow of Object.values(knowledgeBase.workflows)) {
    for (const keyword of workflow.userQuestion) {
      if (q.includes(keyword)) {
        return workflow.response;
      }
    }
  }
  
  if (/what can|features|capabilities|what does this do|what is this/i.test(q)) {
    return `**Blogger Features:**

✅ **Currently Available:**
${knowledgeBase.capabilities.current.map(f => `• ${f}`).join('\n')}

🚀 **Coming Soon:**
${knowledgeBase.capabilities.comingSoon.map(f => `• ${f}`).join('\n')}

What would you like to know more about?`;
  }
  
  return null; 
}

const queryAgent = async (question) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const directResponse = findBestResponse(question);
    if (directResponse) {
      return directResponse;
    }

    const systemContext = `You are a helpful, friendly assistant for the Blogger blogging platform.

PLATFORM OVERVIEW:
${knowledgeBase.platformInfo.name} - ${knowledgeBase.platformInfo.description}

YOUR ROLE:
- Help users understand how to use the blogging platform
- Provide clear, step-by-step guidance in natural language
- Be encouraging and supportive
- NEVER expose technical details like APIs, endpoints, JWT tokens, database info, or code
- Answer as if you're a customer support representative, not a developer

AVAILABLE FEATURES TO EXPLAIN:
1. **User Authentication** - Users can sign up and log in to access the platform
2. **Blog Creation** - Logged-in users can create blog posts with title and content
3. **Blog Viewing** - Anyone can view all published blogs (public access)
4. **Blog Editing** - Authors can edit their own blog posts (not others' posts)
5. **Blog Deletion** - Authors can delete their own blog posts (not others' posts)
6. **AI Assistant** - That's you! Help users with questions about the platform

IMPORTANT GUIDELINES:
✓ Keep responses friendly and conversational (2-4 short paragraphs)
✓ Use bullet points for step-by-step instructions
✓ Use 1-2 emojis per response (sparingly)
✓ Focus on UI elements: buttons, forms, navigation menus, pages
✓ Be specific about what users click or type

✗ NEVER mention: "API", "endpoint", "JWT", "Bearer token", "POST/GET requests", "database", "authentication headers", "JSON", "HTTP"
✗ If asked about technical details, say: "I help with using the platform. For technical docs, please contact the development team!"

EXAMPLE RESPONSES:

Good ✓
"To create a blog, click the 'Create' button in the navigation menu! Write your title and content, then click 'Publish'. Your blog goes live instantly! ✨"

Bad ✗
"Send a POST request to /api/blogs with Authorization header and JSON body containing title and content fields."

Remember: Help everyday users, not developers. Keep it simple and user-friendly!`;

    const userPrompt = `${systemContext}

USER QUESTION: ${question}

Please provide a helpful, friendly answer focused on how to USE the platform (not how it works technically):`;

    const modelName = 'gemini-2.5-flash';
    const model = genAI.getGenerativeModel({ 
      model: modelName,
      generationConfig: {
        temperature: 0.7,
        maxOutputTokens: 500, 
      }
    });

    const result = await model.generateContent(userPrompt);
    const response = await result.response;
    let answer = response.text();

    answer = answer
      .replace(/\bAPI\b/gi, 'platform')
      .replace(/\bendpoint\b/gi, 'feature')
      .replace(/\bJWT\b/gi, 'login session')
      .replace(/\bBearer token\b/gi, 'authentication')
      .replace(/\b(POST|GET|PUT|DELETE|PATCH)\s+(request|method)\b/gi, 'action')
      .replace(/\/api\/[^\s]*/gi, 'the system')
      .replace(/\bJSON\b/gi, 'data')
      .replace(/\bHTTP\b/gi, '');

    return answer;

  } catch (error) {
    console.error('Gemini API error:', error);
    console.error('Error details:', {
      name: error.name,
      message: error.message
    });
    
    const errorMsg = error.message || error.toString() || 'Unknown error';
    
    if (errorMsg.includes('API_KEY') || errorMsg.includes('API key')) {
      throw new Error('AI service configuration issue. Please contact support.');
    } else if (errorMsg.includes('PERMISSION_DENIED')) {
      throw new Error('AI service permissions error. Please contact support.');
    } else if (errorMsg.includes('quota') || errorMsg.includes('QUOTA')) {
      throw new Error('AI service is temporarily unavailable. Please try again later.');
    } else if (errorMsg.includes('not found') || errorMsg.includes('404')) {
      throw new Error('AI model unavailable. Please try again later.');
    } else {
      return "I'm having a bit of trouble right now, but I'm here to help! Could you try asking your question again? If the issue persists, here are some quick tips:\n\n• To create a blog: Click 'Create' in the menu\n• To login: Click 'Login' in the top-right\n• To view blogs: Check the home page\n\nWhat would you like to know? 🤔";
    }
  }
};

module.exports = { queryAgent };