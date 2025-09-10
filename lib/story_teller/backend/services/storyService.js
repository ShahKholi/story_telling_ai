const config = require('../config/config');

class StoryService {
  async generateStory(prompt, language, tone, length) {
    // Use mock for testing
    if (config.useMock) {
      return {
        story: `Once upon a time, in a playful way: ${prompt} in ${language}. A clever crow did funny things and learned a lesson — kids laughed and clapped. Would you like another related story?`
      };
    }

    // Build the prompt for the model
    const fullPrompt = `You are a fun storyteller for kids. Write a ${length} ${tone} story in ${language} based on: ${prompt}. Include one short follow-up suggestion question.`;

    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${config.openai.apiKey}`,
        },
        body: JSON.stringify({
          model: config.openai.model,
          messages: [
            { role: "system", content: "You are a friendly storyteller for kids." },
            { role: "user", content: fullPrompt }
          ],
          max_tokens: 500,
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error("OpenAI error:", response.status, errorText);

        let details = errorText;
        try { details = JSON.parse(errorText); } catch (e) { /* keep raw text */ }

        throw {
          status: response.status,
          error: "OpenAI error",
          details
        };
      }

      const data = await response.json();
      const storyText = data?.choices?.[0]?.message?.content || '';
      return { story: storyText };
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, error: 'Story generation failed', details: error.message };
    }
  }
}

module.exports = new StoryService();