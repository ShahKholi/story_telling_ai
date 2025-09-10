const { S3Client, PutObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const { randomUUID } = require('crypto');
const config = require('../config/config');

class S3Service {
  constructor() {
    this.s3 = new S3Client({
      region: config.aws.region,
      credentials: {
        accessKeyId: config.aws.accessKeyId,
        secretAccessKey: config.aws.secretAccessKey,
      }
    });
    this.bucketName = config.aws.bucketName;
  }

  async uploadAudio(buffer) {
    const key = `audio/${randomUUID()}.mp3`;

    await this.s3.send(new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      Body: buffer,
      ContentType: 'audio/mpeg'
    }));

    return { key };
  }

  async getSignedUrl(key) {
    const url = await getSignedUrl(
      this.s3,
      new GetObjectCommand({
        Bucket: this.bucketName,
        Key: key
      }),
      { expiresIn: 3600 }
    );

    return url;
  }
}

module.exports = new S3Service();