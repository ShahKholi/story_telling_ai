const logger = require('../utils/logger');

/**
 * Generates story text using OpenAI API
 */
const generateStoryText = async ({ prompt, language, tone, length }) => {
  // Use mock if environment variable is set
  if (process.env.USE_MOCK === "true") {
    logger.info('Using mock story generation');
    return `Once upon a time, in a playful way: ${prompt} in ${language}. A clever crow did funny things and learned a lesson — kids laughed and clapped. Would you like another related story?`;
  }

  try {
    logger.info('Calling OpenAI API for story generation');

    // Build the prompt for the model
    const fullPrompt = `You are a fun storyteller for kids. Write a ${length} ${tone} story in ${language} based on: ${prompt}. Include one short follow-up suggestion question.`;

    // Call OpenAI
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a friendly storyteller for kids." },
          { role: "user", content: fullPrompt }
        ],
        max_tokens: 500,
      }),
    });

    // Handle errors
    if (!response.ok) {
      const errorText = await response.text();
      logger.error("OpenAI error:", response.status, errorText);
      throw new Error(`OpenAI API error: ${response.status} - ${errorText}`);
    }

    // Parse response
    const data = await response.json();

    return data?.choices?.[0]?.message?.content || "Sorry, I couldn't generate a story at this time.";
  } catch (error) {
    logger.error("Story generation error:", error);
    throw new Error(`Failed to generate story: ${error.message}`);
  }
};

module.exports = {
  generateStoryText
};