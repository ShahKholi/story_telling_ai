const config = require('../config/config');
const s3Service = require('./s3Service');

class SpeechService {
  async synthesizeSpeech(text, voiceId = config.elevenlabs.defaultVoiceId) {
    try {
      const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
        method: 'POST',
        headers: {
          'xi-api-key': config.elevenlabs.apiKey,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text,
          model: config.elevenlabs.model,
          voice_settings: { stability: 0.3, similarity_boost: 0.75 }
        })
      });

      const contentType = response.headers.get('content-type') || '';

      if (!response.ok || !contentType.includes('audio')) {
        const errorText = await response.text();
        console.error('ElevenLabs error:', response.status, errorText);
        throw { status: response.status, error: 'ElevenLabs error', details: errorText };
      }

      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // Upload to S3
      const { key } = await s3Service.uploadAudio(buffer);
      const url = await s3Service.getSignedUrl(key);

      return { url, key };
    } catch (error) {
      if (error.status) throw error;
      throw { status: 500, error: 'Speech synthesis failed', details: error.message };
    }
  }
}

module.exports = new SpeechService();