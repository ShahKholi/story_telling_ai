const openaiService = require('../services/openaiService');
const ttsService = require('../services/ttsService');
const storageService = require('../services/storageService');
const logger = require('../utils/logger');

/**
 * Generate a story based on user input
 */
const generateStory = async (req, res, next) => {
  try {
    const { prompt = "crow story", language = "English", tone = "funny", length = "short" } = req.body || {};

    logger.info(`Generating ${length} ${tone} story in ${language} about: ${prompt}`);

    // Generate story using OpenAI service
    const storyText = await openaiService.generateStoryText({
      prompt,
      language,
      tone,
      length
    });

    res.json({ story: storyText });
  } catch (err) {
    next(err); // Pass to error handler
  }
};

/**
 * Convert text to speech using ElevenLabs
 */
const synthesizeSpeech = async (req, res, next) => {
  try {
    const { text, voiceId = '21m00Tcm4TlvDq8ikWAM' } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'text is required' });
    }

    logger.info(`Synthesizing speech with voiceId: ${voiceId}, text length: ${text.length}`);

    // Get audio buffer from TTS service
    const audioBuffer = await ttsService.convertTextToSpeech(text, voiceId);

    // Upload to S3 and get URL
    const { url, key } = await storageService.uploadAudio(audioBuffer);

    res.json({ url, key });
  } catch (err) {
    next(err); // Pass to error handler
  }
};

module.exports = {
  generateStory,
  synthesizeSpeech
};