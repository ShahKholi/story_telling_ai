require('dotenv').config();

module.exports = {
  port: process.env.PORT || 3000,
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  },
  elevenlabs: {
    apiKey: process.env.ELEVEN_API_KEY,
    defaultVoiceId: '21m00Tcm4TlvDq8ikWAM',
    model: 'eleven_multilingual_v2',
  },
  aws: {
    region: process.env.AWS_REGION || 'ap-south-1',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    bucketName: process.env.S3_BUCKET_NAME || 'story-telling-ai',
  },
  useMock: process.env.USE_MOCK === 'false',
};