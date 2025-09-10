const logger = require('../utils/logger');

/**
 * Converts text to speech using ElevenLabs API
 * @returns {Promise<Buffer>} Audio buffer
 */
const convertTextToSpeech = async (text, voiceId) => {
  if (!process.env.ELEVEN_API_KEY) {
    throw new Error('ELEVEN_API_KEY not set');
  }

  try {
    logger.info(`Calling ElevenLabs API for voice: ${voiceId}`);

    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'xi-api-key': process.env.ELEVEN_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text,
        model: 'eleven_multilingual_v2',
        voice_settings: { stability: 0.3, similarity_boost: 0.75 }
      })
    });

    // Handle error responses
    if (!response.ok) {
      const errorText = await response.text();
      logger.error('ElevenLabs API error:', response.status, errorText);
      throw new Error(`ElevenLabs API error: ${response.status} - ${errorText}`);
    }

    // Check if response is audio
    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('audio')) {
      const errorText = await response.text();
      logger.error('ElevenLabs returned non-audio content:', contentType, errorText);
      throw new Error('ElevenLabs returned non-audio content');
    }

    // Get the binary audio as buffer
    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  } catch (error) {
    logger.error("TTS conversion error:", error);
    throw new Error(`Failed to synthesize speech: ${error.message}`);
  }
};

module.exports = {
  convertTextToSpeech
};