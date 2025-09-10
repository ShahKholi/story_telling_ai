const { randomUUID } = require('crypto');
const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const logger = require('../utils/logger');

// Initialize S3 client
const s3 = new S3Client({
  region: process.env.AWS_REGION || 'ap-south-1'
});

/**
 * Uploads audio buffer to S3 and returns a presigned URL
 */
const uploadAudio = async (audioBuffer) => {
  const bucketName = process.env.S3_BUCKET_NAME;

  if (!bucketName) {
    throw new Error('S3_BUCKET_NAME not set');
  }

  // Generate a unique key for the file
  const key = `audio/${randomUUID()}.mp3`;

  try {
    logger.info(`Uploading to S3 bucket: ${bucketName}, key: ${key}, bytes: ${audioBuffer.length}`);

    // Upload file to S3
    await s3.send(new PutObjectCommand({
      Bucket: bucketName,
      Key: key,
      Body: audioBuffer,
      ContentType: 'audio/mpeg'
    }));

    // Generate presigned URL
    const url = await getSignedUrl(
      s3,
      new GetObjectCommand({
        Bucket: bucketName,
        Key: key
      }),
      { expiresIn: 3600 } // URL expires in 1 hour
    );

    return { url, key };
  } catch (error) {
    logger.error("S3 upload error:", error);
    throw new Error(`Failed to upload audio: ${error.message}`);
  }
};

module.exports = {
  uploadAudio
};